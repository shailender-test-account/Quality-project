// import { Navigate, Outlet } from "react-router-dom";

// const RoleBasedRoute = ({ allowedRoles }) => {
//   const user = JSON.parse(localStorage.getItem("user"));

//   if (!allowedRoles.includes(user?.role)) {
//     return <Navigate to="/unauthorized" replace />;
//   }

//   return <Outlet />;
// };

// export default RoleBasedRoute;


import { Navigate, Outlet } from "react-router-dom"
import {useSelector} from "react-redux"




const RoleBasedRoute=({allowedRoles})=>{


    // const userdata=useSelector((state)=>state.auth.user)

   
    const {user}=useSelector((state)=>state.auth)
    console.log("my user data",user)
    

    // allowedRoles is array (MNC standard, supports multi-role access)

    // ["Doctor","Admin","Patient"]

 

 

    if(allowedRoles && !allowedRoles.includes(user?.role)){
        return <Navigate to={"/unauthorized"} replace />


    }

    return <Outlet />

}

export default RoleBasedRoute;