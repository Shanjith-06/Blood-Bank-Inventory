import { useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

  const username =
    sessionStorage.getItem("username");

  const role =
    sessionStorage.getItem("role");

  const logout = () => {

    sessionStorage.clear();

    navigate("/");

  };

  return (

    <nav className="navbar navbar-dark bg-danger">

      <div className="container-fluid">

        <span className="navbar-brand">

          🩸 Blood Bank Management System

        </span>

        <div className="text-white">

          Welcome,

          <b>

            {" "}

            {username}

          </b>

          {" | "}

          {role}

          <button

            className="btn btn-light btn-sm ms-3"

            onClick={logout}

          >

            Logout

          </button>

        </div>

      </div>

    </nav>

  );

}

export default Navbar;