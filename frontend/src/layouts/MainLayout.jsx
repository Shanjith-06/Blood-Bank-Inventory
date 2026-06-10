import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function MainLayout({ children }) {

  const [darkMode, setDarkMode] =
    useState(
      localStorage.getItem("theme") === "dark"
    );

  useEffect(() => {

    localStorage.setItem(
      "theme",
      darkMode ? "dark" : "light"
    );

  }, [darkMode]);

  const toggleTheme = () => {

    setDarkMode(
      !darkMode
    );

  };

  return (

    <div
      style={{
        minHeight: "100vh",
        backgroundColor:
          darkMode
            ? "#121212"
            : "#f8f9fa",
        color:
          darkMode
            ? "white"
            : "black"
      }}
    >

      <Navbar
        darkMode={darkMode}
        toggleTheme={toggleTheme}
      />

      <div className="d-flex">

        <Sidebar />

        <div
          className="p-4"
          style={{
            width: "100%"
          }}
        >
          {children}
        </div>

      </div>

    </div>

  );

}

export default MainLayout;