import MainLayout from "../layouts/MainLayout";
import { useState, useEffect } from "react";
import api from "../services/api";

function Hospitals() {

  const [hospital, setHospital] = useState({
    hospitalName: "",
    contactPerson: "",
    email: "",
    phone: "",
    address: ""
  });

  const [hospitals, setHospitals] = useState([]);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchHospitals();
  }, []);

  const fetchHospitals = async () => {

    try {

      const response =
        await api.get("/hospitals");

      setHospitals(response.data || []);

    } catch (error) {

      console.error(error);

    }

  };

  const handleChange = (e) => {

    setHospital({
      ...hospital,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      if (editingId) {

        await api.put(
          `/hospitals/${editingId}`,
          hospital
        );

        alert(
          "Hospital Updated Successfully"
        );

      } else {

        await api.post(
          "/hospitals",
          hospital
        );

        alert(
          "Hospital Added Successfully"
        );

      }

      setHospital({
        hospitalName: "",
        contactPerson: "",
        email: "",
        phone: "",
        address: ""
      });

      setEditingId(null);

      fetchHospitals();

    } catch (error) {

      console.error(error);

      alert(
        "Operation Failed"
      );

    }

  };

  const editHospital = (h) => {

    setEditingId(h.id);

    setHospital({
      hospitalName: h.hospitalName || "",
      contactPerson: h.contactPerson || "",
      email: h.email || "",
      phone: h.phone || "",
      address: h.address || ""
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  };

  const deleteHospital = async (id) => {

    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete this hospital?"
      );

    if (!confirmDelete) {
      return;
    }

    try {

      await api.delete(
        `/hospitals/${id}`
      );

      alert(
        "Hospital Deleted Successfully"
      );

      fetchHospitals();

    } catch (error) {

      console.error(error);

      alert(
        "Delete Failed"
      );

    }

  };

  const filteredHospitals =
    hospitals.filter((h) => {

      const hospitalName =
        (h?.hospitalName || "")
          .toLowerCase();

      return hospitalName.includes(
        search.toLowerCase()
      );

    });

  return (

    <MainLayout>

      <h2 className="mb-4">
        Hospital Management
      </h2>

      <div className="card p-4 shadow">

        <form onSubmit={handleSubmit}>

          <div className="row">

            <div className="col-md-6 mb-3">

              <input
                type="text"
                name="hospitalName"
                placeholder="Hospital Name"
                className="form-control"
                value={hospital.hospitalName}
                onChange={handleChange}
                required
              />

            </div>

            <div className="col-md-6 mb-3">

              <input
                type="text"
                name="contactPerson"
                placeholder="Contact Person"
                className="form-control"
                value={hospital.contactPerson}
                onChange={handleChange}
                required
              />

            </div>

            <div className="col-md-6 mb-3">

              <input
                type="email"
                name="email"
                placeholder="Email"
                className="form-control"
                value={hospital.email}
                onChange={handleChange}
              />

            </div>

            <div className="col-md-6 mb-3">

              <input
                type="text"
                name="phone"
                placeholder="Phone Number"
                className="form-control"
                value={hospital.phone}
                onChange={handleChange}
              />

            </div>

            <div className="col-md-12 mb-3">

              <textarea
                name="address"
                placeholder="Address"
                className="form-control"
                value={hospital.address}
                onChange={handleChange}
              />

            </div>

            <div className="col-md-12">

              <button
                type="submit"
                className="btn btn-danger"
              >
                {
                  editingId
                    ? "Update Hospital"
                    : "Add Hospital"
                }
              </button>

            </div>

          </div>

        </form>

      </div>

      <div className="card shadow mt-4">

        <div className="card-body">

          <h4 className="mb-3">
            All Hospitals
          </h4>

          <input
            type="text"
            className="form-control mb-3"
            placeholder="Search Hospital Name"
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
          />

          <table className="table table-bordered table-striped">

            <thead className="table-dark">

              <tr>

                <th>Hospital Name</th>
                <th>Contact Person</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Actions</th>

              </tr>

            </thead>

            <tbody>

              {

                filteredHospitals.length > 0 ?

                  filteredHospitals.map((h) => (

                    <tr key={h.id}>

                      <td>{h.hospitalName}</td>
                      <td>{h.contactPerson}</td>
                      <td>{h.email}</td>
                      <td>{h.phone}</td>

                      <td>

                        <button
                          className="btn btn-primary btn-sm me-2"
                          onClick={() =>
                            editHospital(h)
                          }
                        >
                          Edit
                        </button>

                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() =>
                            deleteHospital(h.id)
                          }
                        >
                          Delete
                        </button>

                      </td>

                    </tr>

                  ))

                  :

                  <tr>

                    <td
                      colSpan="5"
                      className="text-center"
                    >
                      No Hospitals Found
                    </td>

                  </tr>

              }

            </tbody>

          </table>

        </div>

      </div>

    </MainLayout>

  );

}

export default Hospitals;