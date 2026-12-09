import AdminSidebar from "../components/AdminSidebar";
import Navbar from "../components/Navbar";

function AdminLayout({ children }) {

  return (

    <div className="bg-light" style={{ minHeight: "100vh" }}>

      <Navbar />

      <div className="d-flex">

        <AdminSidebar />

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

export default AdminLayout;