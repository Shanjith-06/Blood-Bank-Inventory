import MainLayout from "../layouts/MainLayout";
import { useState, useEffect } from "react";
import api from "../services/api";

function Requests() {

  const [request, setRequest] = useState({
    hospitalName: "",
    bloodGroup: "",
    unitsRequested: "",
    requestDate: ""
  });

  const [requests, setRequests] = useState([]);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {

    try {

      const response =
        await api.get("/requests");

      setRequests(response.data);

    } catch (error) {

      console.error(error);

    }

  };

  const handleChange = (e) => {

    setRequest({
      ...request,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await api.post(
        "/requests",
        request
      );

      alert(
        "Blood Request Created"
      );

      setRequest({
        hospitalName: "",
        bloodGroup: "",
        unitsRequested: "",
        requestDate: ""
      });

      fetchRequests();

    } catch (error) {

      console.error("FULL ERROR:", error);

      if (error.response) {

        console.log(
          "Status:",
          error.response.status
        );

        console.log(
          "Response:",
          error.response.data
        );

        alert(
          "Status: " +
          error.response.status +
          "\n\n" +
          JSON.stringify(
            error.response.data
          )
        );

      } else {

        alert(
          "Error: " +
          error.message
        );

      }

    }

  };

  const approveRequest = async (id) => {

    try {

      await api.put(
        `/requests/approve/${id}`
      );

      alert(
        "Request Approved"
      );

      fetchRequests();

    } catch (error) {

      console.error(error);

      alert(
        "Approve Failed"
      );

    }

  };

  const rejectRequest = async (id) => {

    try {

      await api.put(
        `/requests/reject/${id}`
      );

      alert(
        "Request Rejected"
      );

      fetchRequests();

    } catch (error) {

      console.error(error);

      alert(
        "Reject Failed"
      );

    }

  };

  return (

    <MainLayout>

      <h2 className="mb-4">
        Blood Requests
      </h2>

      <div className="card p-4 shadow">

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="hospitalName"
            placeholder="Hospital Name"
            className="form-control mb-3"
            value={request.hospitalName}
            onChange={handleChange}
          />

          <select
            name="bloodGroup"
            className="form-control mb-3"
            value={request.bloodGroup}
            onChange={handleChange}
          >

            <option value="">
              Select Blood Group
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

          <input
            type="number"
            name="unitsRequested"
            placeholder="Units Requested"
            className="form-control mb-3"
            value={request.unitsRequested}
            onChange={handleChange}
          />

          <input
            type="date"
            name="requestDate"
            className="form-control mb-3"
            value={request.requestDate}
            onChange={handleChange}
          />

          <button
            type="submit"
            className="btn btn-danger"
          >
            Create Request
          </button>

        </form>

      </div>

      <div className="card mt-4 shadow">

        <div className="card-body">

          <h4>All Requests</h4>

          <table className="table table-bordered">

            <thead>

              <tr>

                <th>Hospital</th>
                <th>Blood Group</th>
                <th>Units</th>
                <th>Status</th>
                <th>Action</th>

              </tr>

            </thead>

            <tbody>

              {

                requests.length > 0 ?

                  requests.map((r) => (

                    <tr key={r.id}>

                      <td>{r.hospitalName}</td>

                      <td>{r.bloodGroup}</td>

                      <td>{r.unitsRequested}</td>

                      <td>

                        {

                          r.status === "Approved" ?

                            <span className="badge bg-success">
                              Approved
                            </span>

                            :

                            r.status === "Rejected" ?

                              <span className="badge bg-danger">
                                Rejected
                              </span>

                              :

                              <span className="badge bg-warning text-dark">
                                Pending
                              </span>

                        }

                      </td>

                      <td>

                        {

                          r.status === "Pending" &&

                          <>

                            <button
                              type="button"
                              className="btn btn-success btn-sm me-2"
                              onClick={() =>
                                approveRequest(r.id)
                              }
                            >
                              Approve
                            </button>

                            <button
                              type="button"
                              className="btn btn-danger btn-sm"
                              onClick={() =>
                                rejectRequest(r.id)
                              }
                            >
                              Reject
                            </button>

                          </>

                        }

                      </td>

                    </tr>

                  ))

                  :

                  <tr>

                    <td
                      colSpan="5"
                      className="text-center"
                    >
                      No Requests Found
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

export default Requests;