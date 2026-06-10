import { useNavigate } from "react-router-dom";

function Navbar({
  darkMode,
  toggleTheme
}) {

  const navigate =
    useNavigate();

  const logout = () => {

    sessionStorage.removeItem(
      "isLoggedIn"
    );

    navigate("/");

  };

  return (

    <nav className="navbar navbar-dark bg-danger">

      <div className="container-fluid">

        <span className="navbar-brand">
          Blood Bank System
        </span>

        <div>

          <button
            className="btn btn-light me-2"
            onClick={toggleTheme}
          >

            {
              darkMode
                ? "☀ Light Mode"
                : "🌙 Dark Mode"
            }

          </button>

          <button
            className="btn btn-warning"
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