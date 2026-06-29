import apiClient from "../api/axiosinstance.js";

export const addSite = async (userData) => {
    try {
        const response = await apiClient.post("/site/add-site", userData,
          
        );
        // http://localhost:5000/api/v1/auth/regsiter
        return response.data; // Standardized ApiResponse from backend
    } catch (error) {
        throw error; // Let the component handle the UI error message
    }
};






















