import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Login from "../pages/Login";

import AdminDashboard from "../pages/AdminDashboard";
import HospitalPortal from "../pages/HospitalPortal";

import Donors from "../pages/Donors";
import Hospitals from "../pages/Hospitals";
import Inventory from "../pages/Inventory";
import Requests from "../pages/Requests";
import Issues from "../pages/Issues";
import Reports from "../pages/Reports";
import Camps from "../pages/Camps";
import Certificate from "../pages/Certificate";

import ProtectedRoute from "./ProtectedRoute";

function AppRoutes() {

  return (

    <BrowserRouter>

      <Routes>

        {/* Login */}

        <Route
          path="/"
          element={<Login />}
        />

        {/* ================= ADMIN ================= */}

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute role="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/donors"
          element={
            <ProtectedRoute role="admin">
              <Donors />
            </ProtectedRoute>
          }
        />

        <Route
          path="/hospitals"
          element={
            <ProtectedRoute role="admin">
              <Hospitals />
            </ProtectedRoute>
          }
        />

        <Route
          path="/inventory"
          element={
            <ProtectedRoute role="admin">
              <Inventory />
            </ProtectedRoute>
          }
        />

        <Route
          path="/requests"
          element={
            <ProtectedRoute role="admin">
              <Requests />
            </ProtectedRoute>
          }
        />

        <Route
          path="/issues"
          element={
            <ProtectedRoute role="admin">
              <Issues />
            </ProtectedRoute>
          }
        />

        <Route
          path="/reports"
          element={
            <ProtectedRoute role="admin">
              <Reports />
            </ProtectedRoute>
          }
        />

        <Route
          path="/camps"
          element={
            <ProtectedRoute role="admin">
              <Camps />
            </ProtectedRoute>
          }
        />

        <Route
          path="/certificate"
          element={
            <ProtectedRoute role="admin">
              <Certificate />
            </ProtectedRoute>
          }
        />

        {/* ================= HOSPITAL ================= */}

        <Route
          path="/hospital"
          element={
            <ProtectedRoute role="hospital">
              <HospitalPortal />
            </ProtectedRoute>
          }
        />

      </Routes>

    </BrowserRouter>

  );

}

export default AppRoutes;