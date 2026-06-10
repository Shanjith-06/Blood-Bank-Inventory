import { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

function Login() {

  const navigate = useNavigate();

  const [username, setUsername] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const handleLogin = (e) => {

    e.preventDefault();

    if (
      username === "admin" &&
      password === "admin123"
    ) {

      sessionStorage.setItem(
        "isLoggedIn",
        "true"
      );

      navigate("/dashboard");

    } else {

      alert(
        "Invalid Username or Password"
      );

    }

  };

  return (

    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
        position: "relative",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?q=80&w=1920')",
        backgroundSize: "cover",
        backgroundPosition: "center"
      }}
    >

      {/* Logo */}

      <img
        src={logo}
        alt="Blood Bank Logo"
        style={{
          position: "absolute",
          top: "20px",
          left: "20px",
          width: "70px",
          height: "70px",
          objectFit: "contain"
        }}
      />

      <div
        className="card shadow-lg border-0"
        style={{
          width: "400px",
          backdropFilter: "blur(10px)",
          background:
            "rgba(255,255,255,0.85)",
          borderRadius: "15px"
        }}
      >

        <div className="card-body p-4">

          <h1
            className="text-center mb-2"
            style={{
              color: "#b91c1c",
              fontWeight: "bold"
            }}
          >
            Blood Bank System
          </h1>

          <h4 className="text-center mb-4">
            Admin Login
          </h4>

          <form onSubmit={handleLogin}>

            <div className="mb-3">

              <input
                type="text"
                className="form-control"
                placeholder="Username"
                value={username}
                onChange={(e) =>
                  setUsername(
                    e.target.value
                  )
                }
                required
              />

            </div>

            <div className="mb-3">

              <input
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                className="form-control"
                placeholder="Password"
                value={password}
                onChange={(e) =>
                  setPassword(
                    e.target.value
                  )
                }
                required
              />

            </div>

            <div className="form-check mb-3">

              <input
                type="checkbox"
                className="form-check-input"
                checked={showPassword}
                onChange={() =>
                  setShowPassword(
                    !showPassword
                  )
                }
              />

              <label className="form-check-label">
                Show Password
              </label>

            </div>

            <button
              type="submit"
              className="btn btn-danger w-100"
              style={{
                borderRadius: "8px"
              }}
            >
              Login
            </button>

          </form>

        </div>

      </div>

    </div>

  );

}

export default Login;