import { Sitemodel } from "../models/site.model.js";

export const createSite = async (req,res) => {
    try {
        const { siteCode, siteName, location,status} = req.body;

        // Validate required fields
        if (!siteCode || !siteName || !location) {
            return res.status(400).json({
                success: false,
                message: 'Please provide siteId, siteName, and location'
            });
        }

        // Check if siteId already exists
        const existingSite = await Sitemodel.findOne({ siteCode });
        if (existingSite) {
            return res.status(400).json({
                success: false,
                message: 'Site ID already exists'
            });
        }

        // Check if siteName already exists
        const existingSiteName = await Sitemodel.findOne({ siteName });
        if (existingSiteName) {
            return res.status(400).json({
                success: false,
                message: 'Site name already exists'
            });
        }

        // Create site
        const site = new Sitemodel({
            siteCode,
            siteName,
            location,
            status: status || 'active'
        });

        await site.save();

        res.status(201).json({
            success: true,
            message: 'Site created successfully',
            data: site
        });
    } catch (error) {
        console.error('Create site error:', error);
        res.status(500).json({
            success: false,
            message: 'Error creating site',
            error: error.message
        });
    }
};


export const getSites = async (req, res) => {
    try {
        const { 
            status, 
            state, 
            city, 
            siteCode, 
            siteName,
            page = 1,
            limit = 10,
            sortBy = 'createdAt',
            sortOrder = 'desc'
        } = req.query;

        // Convert page and limit to numbers
        const pageNum = parseInt(page, 10);
        const limitNum = parseInt(limit, 10);
        const skip = (pageNum - 1) * limitNum;

        // Build filter
        const filter = {};
        
        // Exact match filters
        if (status) filter.status = status;
        if (state) filter.state = state;
        if (city) filter.city = city;
        if (siteCode) filter.siteCode = siteCode;

        // Text search with regex (case-insensitive)
        if (siteName) {
            filter.siteName = { $regex: siteName, $options: 'i' };
        }

        // Build sort object
        const sort = {};
        sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

        // Execute queries in parallel for better performance
        const [sites, totalCount] = await Promise.all([
            Sitemodel.find(filter)
                .sort(sort)
                .skip(skip)
                .limit(limitNum)
                .lean(), // Use lean() for plain JS objects (faster)
            Sitemodel.countDocuments(filter)
        ]);

        // Calculate pagination metadata
        const totalPages = Math.ceil(totalCount / limitNum);
        const hasNextPage = pageNum < totalPages;
        const hasPrevPage = pageNum > 1;

        res.status(200).json({
            success: true,
            data: sites,
            pagination: {
                currentPage: pageNum,
                totalPages,
                totalCount,
                limit: limitNum,
                hasNextPage,
                hasPrevPage,
                nextPage: hasNextPage ? pageNum + 1 : null,
                prevPage: hasPrevPage ? pageNum - 1 : null
            }
        });
    } catch (error) {
        console.error('Get sites error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching sites',
            error: error.message
        });
    }
};