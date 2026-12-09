import HospitalSidebar from "../components/HospitalSidebar";
import Navbar from "../components/Navbar";

function HospitalLayout({ children }) {

  return (

    <div className="bg-light" style={{ minHeight: "100vh" }}>

      <Navbar />

      <div className="d-flex">

        <HospitalSidebar />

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

export default HospitalLayout;