import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, role }) {

  const isLoggedIn =
    sessionStorage.getItem("isLoggedIn");

  const userRole =
    sessionStorage.getItem("role");

  if (!isLoggedIn) {

    return <Navigate to="/" />;

  }

  if (role && role !== userRole) {

    return <Navigate to="/" />;

  }

  return children;

}

export default ProtectedRoute;