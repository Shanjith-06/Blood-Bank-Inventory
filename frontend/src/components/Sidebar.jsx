import { Link } from "react-router-dom";

function Sidebar() {

  return (

    <div
      className="bg-dark text-white p-3"
      style={{
        width: "250px",
        minHeight: "100vh"
      }}
    >

      <h3 className="mb-4 text-center">
        Blood Bank
      </h3>

      <ul className="nav flex-column">

        <li className="nav-item mb-2">
          <Link
            className="nav-link text-white"
            to="/dashboard"
          >
            Dashboard
          </Link>
        </li>

        <li className="nav-item mb-2">
          <Link
            className="nav-link text-white"
            to="/donors"
          >
            Donors
          </Link>
        </li>

        <li className="nav-item mb-2">
          <Link
            className="nav-link text-white"
            to="/hospitals"
          >
            Hospitals
          </Link>
        </li>

        <li className="nav-item mb-2">
          <Link
            className="nav-link text-white"
            to="/inventory"
          >
            Inventory
          </Link>
        </li>

        <li className="nav-item mb-2">
          <Link
            className="nav-link text-white"
            to="/requests"
          >
            Requests
          </Link>
        </li>

        <li className="nav-item mb-2">
          <Link
            className="nav-link text-white"
            to="/issues"
          >
            Issues
          </Link>
        </li>

        <li className="nav-item mb-2">
          <Link
            className="nav-link text-white"
            to="/reports"
          >
            Reports
          </Link>
        </li>

<li className="nav-item mb-2">
  <Link
    className="nav-link text-white"
    to="/camps"
  >
    Camps
  </Link>
</li>

<li className="nav-item mb-2">

  <Link
    className="nav-link text-white"
    to="/certificate"
  >
    Certificate
  </Link>

</li>
      </ul>

    </div>

  );

}

export default Sidebar;