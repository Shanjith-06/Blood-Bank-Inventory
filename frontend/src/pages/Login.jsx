import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import logo from "../assets/logo.png";

function Login() {

  const navigate = useNavigate();

  const [role, setRole] = useState("Admin");

  const [username, setUsername] = useState("");

  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const handleLogin = async (e) => {

    e.preventDefault();

    // -------------------- ADMIN --------------------

    if (role === "Admin") {

      if (
        username === "admin" &&
        password === "admin123"
      ) {

        sessionStorage.setItem(
          "isLoggedIn",
          "true"
        );

        sessionStorage.setItem(
          "role",
          "admin"
        );

        sessionStorage.setItem(
          "username",
          "Administrator"
        );

        navigate("/dashboard");

      }

      else {

        alert("Invalid Admin Credentials");

      }

      return;

    }

    // -------------------- HOSPITAL --------------------

    try {

      const response =
        await api.post(
          "/hospital-users/login",
          {
            username,
            password
          }
        );

      if (response.data) {

        sessionStorage.setItem(
          "isLoggedIn",
          "true"
        );

        sessionStorage.setItem(
          "role",
          "hospital"
        );

        sessionStorage.setItem(
          "username",
          response.data.hospitalName
        );

       navigate("/hospital");

      }

    }

    catch {

      alert("Invalid Hospital Credentials");

    }

  };

  return (

    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?q=80&w=1920')",
        backgroundSize: "cover",
        backgroundPosition: "center"
      }}
    >

      <div
        className="card shadow-lg border-0"
        style={{
          width: "420px",
          borderRadius: "20px",
          background:
            "rgba(255,255,255,0.90)"
        }}
      >

        <div className="card-body p-5">

          <div className="text-center mb-4">

            <img
              src={logo}
              alt="Logo"
              style={{
                width: "80px"
              }}
            />

            <h2
              className="mt-3"
              style={{
                color: "#b91c1c",
                fontWeight: "bold"
              }}
            >

              Blood Bank

            </h2>

            <p>

              Inventory Management System

            </p>

          </div>

          <form onSubmit={handleLogin}>

            <div className="mb-3">

              <label>

                Login As

              </label>

              <select

                className="form-control"

                value={role}

                onChange={(e)=>

                  setRole(
                    e.target.value
                  )

                }

              >

                <option>

                  Admin

                </option>

                <option>

                  Hospital

                </option>

              </select>

            </div>

            <div className="mb-3">

              <input

                className="form-control"

                placeholder="Username"

                value={username}

                onChange={(e)=>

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

                onChange={(e)=>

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

                checked={
                  showPassword
                }

                onChange={()=>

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

              className={
                role === "Admin"

                  ?

                  "btn btn-danger w-100"

                  :

                  "btn btn-primary w-100"

              }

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