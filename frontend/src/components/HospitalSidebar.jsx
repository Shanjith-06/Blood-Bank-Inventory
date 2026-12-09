import { Link } from "react-router-dom";

function HospitalSidebar() {

  return (

    <div
      className="bg-primary text-white"
      style={{
        width: "250px",
        minHeight: "100vh"
      }}
    >

      <h4 className="text-center py-4">

        Hospital Portal

      </h4>

      <ul className="nav flex-column">

        <li className="nav-item">

          <Link
            className="nav-link text-white"
            to="/hospital/dashboard"
          >

            Dashboard

          </Link>

        </li>

        <li className="nav-item">

          <Link
            className="nav-link text-white"
            to="/hospital/blood"
          >

            Blood Availability

          </Link>

        </li>

        <li className="nav-item">

          <Link
            className="nav-link text-white"
            to="/hospital/request"
          >

            Generate Request

          </Link>

        </li>

        <li className="nav-item">

          <Link
            className="nav-link text-white"
            to="/hospital/myrequests"
          >

            My Requests

          </Link>

        </li>

      </ul>

    </div>

  );

}

export default HospitalSidebar;