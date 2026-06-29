import { createBrowserRouter } from "react-router-dom";
import Register from "./components/Register";
import Unauthorized from "./features/auth/Unauthorized";
import ProtectedRoute from "./app/router/Protectedroute";
import RoleBasedRoute from "./app/router/Rolebasedrouter";
import AdminLayout from "./Layouts/AdminLayout";
import Admindashboard from "./features/admin/Admindashboard";
import Login from "./components/Login";
import Createsite from "./features/admin/Createsite";
import Viewallsites from "./features/admin/Viewallsites";




const router = createBrowserRouter(
    [
        // public routes
        {
            path: "/login",
            element: <Login/>

        },

        {
            path: "/register",
            element: <Register />
        },
        {
            path: "/unauthorized",
            element: <Unauthorized />
        },

        // protected route
        {
            element: <ProtectedRoute />,
            children: [
                // Admin Routes
                {
                    element: <RoleBasedRoute allowedRoles={["admin"]} />,
                    children: [
                        {
                            path: "/admin",
                            element: <AdminLayout />,
                            children: [
                                {
                                    // /admin/dashboard
                                    path: "dashboard",
                                    element: <Admindashboard />


                                },

                                {
                                    // /admin/dashboard
                                    path: "create-site",
                                    element: <Createsite />


                                },


                                 {
                                    // /admin/dashboard
                                    path: "all-sites",
                                    element: <Viewallsites />


                                },
                               
                              


                                
                                 


                                



                            ]
                        }
                    ]
                },

                // // doctor routes

                // {

                //     element: <RoleBasedRoute allowedRoles={["Student"]} />,
                //     children: [
                //         {
                //             path: "/student",
                //             element: <DoctorLayout />,
                //             children: [
                //                 {
                //                     path: "dashboard",
                //                     element: <Doctordashboard />
                //                 }
                //             ]
                //         }

                //     ]
                // },

                // // patient  routes

                // {

                //     element: <RoleBasedRoute allowedRoles={["Instructor"]} />,
                //     children: [
                //         {
                //             path: "/instructor",
                //             element: <PatientLayout />,
                //             children: [
                //                 {
                //                     path: "dashboard",
                //                     element: <Patientdashboard />
                //                 }
                //             ]
                //         }

                //     ]
                // },
            ]
        }


    ]
)


export default router;