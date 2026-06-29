import { useEffect } from "react";
import apiClient from "./api/axiosinstance.js";
import Register from "./components/Register";
import { useDispatch, useSelector } from 'react-redux';
import { logout, setCredentials, setLoading } from "./redux/slices/authslices.js";
import { Outlet } from "react-router-dom";




function App() {
    const dispatch = useDispatch();
    const { isLoading, isAuthenticated } = useSelector((state) => state.auth);

    useEffect(() => {
        const initializeAuth = async () => {
            // Check if token exists
            const token = localStorage.getItem('token');
            
            // if (!token) {
            //     // No token, set loading to false and logout
            //     dispatch(setLoading(false));
            //     dispatch(logout());
            //     return;
            // }

            try {
                const response = await apiClient.get('/auth/current-user');

                if (response.data?.success && response.data?.user) {
                    // Store the new token if provided
                    if (response.data.token) {
                        localStorage.setItem('token', response.data.token);
                    }
                    
                    dispatch(setCredentials({
                        user: response.data.user,
                        token: response.data.token || token
                    }));
                } else {
                    // Invalid response
                    dispatch(logout());
                }
            } catch (error) {
                // Clear everything on error
                localStorage.removeItem('token');
                dispatch(logout());
                console.error('Session invalid:', error);
            } finally {
                dispatch(setLoading(false));
            }
        };

        initializeAuth();
    }, [dispatch]);
    return (
        <div className="App">

            <Outlet />


        </div>
    );
}

export default App;
