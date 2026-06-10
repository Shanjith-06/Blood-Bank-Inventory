import MainLayout from "../layouts/MainLayout";
import { useState, useEffect } from "react";
import api from "../services/api";

function Donors() {

  const [donor, setDonor] = useState({
    name: "",
    age: "",
    gender: "",
    bloodGroup: "",
    phone: "",
    email: "",
    address: ""
  });

  const [donors, setDonors] = useState([]);
  const [search, setSearch] = useState("");
  const [bloodFilter, setBloodFilter] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchDonors();
  }, []);

  const fetchDonors = async () => {

    try {

      const response = await api.get("/donors");

      setDonors(response.data || []);

    } catch (error) {

      console.error(error);

    }

  };

  const handleChange = (e) => {

    setDonor({
      ...donor,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      if (editingId) {

        await api.put(
          `/donors/${editingId}`,
          donor
        );

        alert("Donor Updated Successfully");

      } else {

        await api.post(
          "/donors",
          donor
        );

        alert("Donor Added Successfully");

      }

      setDonor({
        name: "",
        age: "",
        gender: "",
        bloodGroup: "",
        phone: "",
        email: "",
        address: ""
      });

      setEditingId(null);

      fetchDonors();

    } catch (error) {

      console.error(error);

      alert("Operation Failed");

    }

  };

  const editDonor = (d) => {

    setEditingId(d.id);

    setDonor({
      name: d.name || "",
      age: d.age || "",
      gender: d.gender || "",
      bloodGroup: d.bloodGroup || "",
      phone: d.phone || "",
      email: d.email || "",
      address: d.address || ""
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  };

  const deleteDonor = async (id) => {

    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete this donor?"
      );

    if (!confirmDelete) {
      return;
    }

    try {

      await api.delete(
        `/donors/${id}`
      );

      alert(
        "Donor Deleted Successfully"
      );

      fetchDonors();

    } catch (error) {

      console.error(error);

      alert(
        "Delete Failed"
      );

    }

  };

  const filteredDonors = donors.filter((d) => {

    const donorName =
      (d?.name || "")
        .toLowerCase();

    const searchText =
      search.toLowerCase();

    const matchName =
      donorName.includes(
        searchText
      );

    const matchBlood =

      bloodFilter === ""

      ||

      d?.bloodGroup ===
      bloodFilter;

    return (
      matchName &&
      matchBlood
    );

  });

  return (

    <MainLayout>

      <h2 className="mb-4">
        Donor Management
      </h2>

      <div className="card p-4 shadow">

        <form onSubmit={handleSubmit}>

          <div className="row">

            <div className="col-md-6 mb-3">

              <input
                type="text"
                name="name"
                placeholder="Donor Name"
                className="form-control"
                value={donor.name}
                onChange={handleChange}
                required
              />

            </div>

            <div className="col-md-6 mb-3">

              <input
                type="number"
                name="age"
                placeholder="Age"
                className="form-control"
                value={donor.age}
                onChange={handleChange}
                required
              />

            </div>

            <div className="col-md-6 mb-3">

              <select
                name="gender"
                className="form-control"
                value={donor.gender}
                onChange={handleChange}
                required
              >

                <option value="">
                  Select Gender
                </option>

                <option value="Male">
                  Male
                </option>

                <option value="Female">
                  Female
                </option>

              </select>

            </div>

            <div className="col-md-6 mb-3">

              <select
                name="bloodGroup"
                className="form-control"
                value={donor.bloodGroup}
                onChange={handleChange}
                required
              >

                <option value="">
                  Blood Group
                </option>

                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>

              </select>

            </div>

            <div className="col-md-6 mb-3">

              <input
                type="text"
                name="phone"
                placeholder="Phone"
                className="form-control"
                value={donor.phone}
                onChange={handleChange}
              />

            </div>

            <div className="col-md-6 mb-3">

              <input
                type="email"
                name="email"
                placeholder="Email"
                className="form-control"
                value={donor.email}
                onChange={handleChange}
              />

            </div>

            <div className="col-md-12 mb-3">

              <textarea
                name="address"
                placeholder="Address"
                className="form-control"
                value={donor.address}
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
                    ? "Update Donor"
                    : "Add Donor"
                }
              </button>

            </div>

          </div>

        </form>

      </div>

      <div className="card shadow mt-4">

        <div className="card-body">

          <h4 className="mb-3">
            All Donors
          </h4>

          <div className="row mb-3">

            <div className="col-md-6">

              <input
                type="text"
                className="form-control"
                placeholder="Search Donor Name"
                value={search}
                onChange={(e) =>
                  setSearch(
                    e.target.value
                  )
                }
              />

            </div>

            <div className="col-md-6">

              <select
                className="form-control"
                value={bloodFilter}
                onChange={(e) =>
                  setBloodFilter(
                    e.target.value
                  )
                }
              >

                <option value="">
                  All Blood Groups
                </option>

                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>

              </select>

            </div>

          </div>

          <table className="table table-bordered table-striped">

            <thead className="table-dark">

              <tr>

                <th>Name</th>
                <th>Age</th>
                <th>Gender</th>
                <th>Blood Group</th>
                <th>Phone</th>
                <th>Email</th>
                <th>Actions</th>

              </tr>

            </thead>

            <tbody>

              {

                filteredDonors.length > 0 ?

                  filteredDonors.map((d) => (

                    <tr key={d.id}>

                      <td>{d.name}</td>
                      <td>{d.age}</td>
                      <td>{d.gender}</td>
                      <td>{d.bloodGroup}</td>
                      <td>{d.phone}</td>
                      <td>{d.email}</td>

                      <td>

                        <button
                          className="btn btn-primary btn-sm me-2"
                          onClick={() =>
                            editDonor(d)
                          }
                        >
                          Edit
                        </button>

                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() =>
                            deleteDonor(d.id)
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
                      colSpan="7"
                      className="text-center"
                    >
                      No Donors Found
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

export default Donors;