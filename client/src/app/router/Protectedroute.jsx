import { Navigate, Outlet ,useLocation} from "react-router-dom";
import { useSelector } from "react-redux";



const ProtectedRoute = () => {

  const {user,isAuthenticated,loading}=useSelector((state)=>state.auth);
  const location = useLocation();
  
  

  if (!isAuthenticated) {
    // Redirect to login but save the current location to return after login
    return <Navigate to="/login" state={{ from: location }} replace />;
  }



  return <Outlet />;
};

export default ProtectedRoute;