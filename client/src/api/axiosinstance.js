import axios from "axios";


const apiClient = axios.create({
    baseURL: "/api/v1", // Proxy handles the domain
    withCredentials: true, // Crucial for HttpOnly cookies
    headers: {
        "Content-Type": "application/json",
    },
});


apiClient.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

apiClient.interceptors.response.use(
    (response) => {
        // If response contains a new token, store it
        if (response.data?.token) {
            localStorage.setItem('token', response.data.token);
        }
        return response;
    },
    async (error) => {
        const originalRequest = error.config;

        // Handle 401 for token expiration
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;
            
            try {
                // Try to refresh token
                const response = await apiClient.post('/auth/refresh-token', {}, {
                    withCredentials: true
                });
                
                // If refresh token gives new access token
                if (response.data?.token) {
                    localStorage.setItem('token', response.data.token);
                }
                
                // Retry original request with new token
                return apiClient(originalRequest);
            } catch (refreshError) {
                // Refresh failed - clear everything
                localStorage.removeItem('token');
                
                // Redirect to login if not already there
                if (window.location.pathname !== '/login') {
                    window.location.href = '/login';
                }
                return Promise.reject(refreshError);
            }
        }

        const customError = {
            message: error.response?.data?.message || "Something went wrong",
            status: error.response?.status || 500,
            data: error.response?.data
        };

        return Promise.reject(customError);
    }
);



export default apiClient;