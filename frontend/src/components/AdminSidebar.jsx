import { Link } from "react-router-dom";

function AdminSidebar() {

  return (

    <div
      className="bg-danger text-white"
      style={{
        width: "250px",
        minHeight: "100vh"
      }}
    >

      <h4 className="text-center py-4">
        Admin
      </h4>

      <ul className="nav flex-column">

        <li className="nav-item">
          <Link className="nav-link text-white" to="/admin/dashboard">
            Dashboard
          </Link>
        </li>

        <li className="nav-item">
          <Link className="nav-link text-white" to="/donors">
            Donors
          </Link>
        </li>

        <li className="nav-item">
          <Link className="nav-link text-white" to="/hospitals">
            Hospitals
          </Link>
        </li>

        <li className="nav-item">
          <Link className="nav-link text-white" to="/inventory">
            Inventory
          </Link>
        </li>

        <li className="nav-item">
          <Link className="nav-link text-white" to="/requests">
            Blood Requests
          </Link>
        </li>

        <li className="nav-item">
          <Link className="nav-link text-white" to="/issues">
            Blood Issues
          </Link>
        </li>

        <li className="nav-item">
          <Link className="nav-link text-white" to="/camps">
            Donation Camps
          </Link>
        </li>

        <li className="nav-item">
          <Link className="nav-link text-white" to="/reports">
            Reports
          </Link>
        </li>

        <li className="nav-item">
          <Link className="nav-link text-white" to="/certificate">
            Certificate
          </Link>
        </li>

      </ul>

    </div>

  );

}

export default AdminSidebar;