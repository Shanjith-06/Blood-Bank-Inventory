import MainLayout from "../layouts/MainLayout";
import { useState, useEffect } from "react";
import api from "../services/api";

function Camps() {

  const [camp, setCamp] = useState({
    campName: "",
    location: "",
    organizer: "",
    campDate: "",
    expectedDonors: ""
  });

  const [camps, setCamps] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchCamps();
  }, []);

  const fetchCamps = async () => {

    try {

      const response =
        await api.get("/camps");

      setCamps(response.data || []);

    } catch (error) {

      console.error(error);

    }

  };

  const handleChange = (e) => {

    setCamp({
      ...camp,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await api.post(
        "/camps",
        camp
      );

      alert(
        "Camp Added Successfully"
      );

      setCamp({
        campName: "",
        location: "",
        organizer: "",
        campDate: "",
        expectedDonors: ""
      });

      fetchCamps();

    } catch (error) {

      console.error(error);

      alert(
        "Error Adding Camp"
      );

    }

  };

  const filteredCamps =
    camps.filter((c) => {

      const campName =
        (c?.campName || "")
          .toLowerCase();

      return campName.includes(
        search.toLowerCase()
      );

    });

  return (

    <MainLayout>

      <h2 className="mb-4">
        Donation Camp Management
      </h2>

      <div className="card p-4 shadow">

        <form onSubmit={handleSubmit}>

          <div className="row">

            <div className="col-md-6 mb-3">

              <input
                type="text"
                name="campName"
                placeholder="Camp Name"
                className="form-control"
                value={camp.campName}
                onChange={handleChange}
                required
              />

            </div>

            <div className="col-md-6 mb-3">

              <input
                type="text"
                name="location"
                placeholder="Location"
                className="form-control"
                value={camp.location}
                onChange={handleChange}
                required
              />

            </div>

            <div className="col-md-6 mb-3">

              <input
                type="text"
                name="organizer"
                placeholder="Organizer"
                className="form-control"
                value={camp.organizer}
                onChange={handleChange}
                required
              />

            </div>

            <div className="col-md-6 mb-3">

              <input
                type="date"
                name="campDate"
                className="form-control"
                value={camp.campDate}
                onChange={handleChange}
                required
              />

            </div>

            <div className="col-md-12 mb-3">

              <input
                type="number"
                name="expectedDonors"
                placeholder="Expected Donors"
                className="form-control"
                value={camp.expectedDonors}
                onChange={handleChange}
                required
              />

            </div>

            <div className="col-md-12">

              <button
                type="submit"
                className="btn btn-danger"
              >
                Add Camp
              </button>

            </div>

          </div>

        </form>

      </div>

      <div className="card shadow mt-4">

        <div className="card-body">

          <h4 className="mb-3">
            All Camps
          </h4>

          <input
            type="text"
            className="form-control mb-3"
            placeholder="Search Camp Name"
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

                <th>Camp Name</th>
                <th>Location</th>
                <th>Organizer</th>
                <th>Date</th>
                <th>Expected Donors</th>

              </tr>

            </thead>

            <tbody>

              {

                filteredCamps.length > 0 ?

                  filteredCamps.map((c) => (

                    <tr key={c.id}>

                      <td>{c.campName}</td>
                      <td>{c.location}</td>
                      <td>{c.organizer}</td>
                      <td>{c.campDate}</td>
                      <td>{c.expectedDonors}</td>

                    </tr>

                  ))

                  :

                  <tr>

                    <td
                      colSpan="5"
                      className="text-center"
                    >
                      No Camps Found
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

export default Camps;