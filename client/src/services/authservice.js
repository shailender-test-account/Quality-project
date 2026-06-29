import apiClient from "../api/axiosinstance.js";


export const registerUser = async (userData) => {
    try {
        const response = await apiClient.post("/auth/register", userData);
        // http://localhost:5000/api/v1/auth/regsiter
        return response.data; // Standardized ApiResponse from backend
    } catch (error) {
        throw error; // Let the component handle the UI error message
    }
};

export const loginUser=async(userData)=>{
    try {
         const response = await apiClient.post("/auth/login", userData);
        
        return response.data;
        
    } catch (error) {
         throw error; 
        
    }
}