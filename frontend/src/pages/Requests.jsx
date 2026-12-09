import AdminLayout from "../layouts/AdminLayout";
import { useEffect, useState } from "react";
import api from "../services/api";

function Requests() {

  const [requests, setRequests] = useState([]);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  const loadRequests = async () => {

    try {

      const response = await api.get("/requests");

      setRequests(response.data);

    } catch (error) {

      console.error(error);

    }

  };

  useEffect(() => {
    const refreshRequests = async () => {
      await loadRequests();
    };

    refreshRequests();
  }, []);

  const approveRequest = async (id) => {

    const confirmApprove = window.confirm(
      "Are you sure you want to approve this request?"
    );

    if (!confirmApprove) return;

    try {

      await api.put(`/requests/approve/${id}`);

      alert("Request Approved Successfully");

      loadRequests();

    } catch (error) {

      console.error(error);

      alert("Unable to approve request");

    }

  };

  const rejectRequest = async (id) => {

    const confirmReject = window.confirm(
      "Are you sure you want to reject this request?"
    );

    if (!confirmReject) return;

    try {

      await api.put(`/requests/reject/${id}`);

      alert("Request Rejected");

      loadRequests();

    } catch (error) {

      console.error(error);

      alert("Unable to reject request");

    }

  };

  const filteredRequests = requests
    .filter(request =>
      request.hospitalName
        .toLowerCase()
        .includes(search.toLowerCase())
    )
    .filter(request =>
      filterStatus === "All"
        ? true
        : request.status === filterStatus
    );

  return (

    <AdminLayout>

      <h2 className="mb-4 text-danger">

        Blood Requests Management

      </h2>

      <div className="card shadow">

        <div className="card-body">

          {/* Search & Filter */}

          <div className="row mb-4">

            <div className="col-md-5">

              <input
                type="text"
                className="form-control"
                placeholder="🔍 Search Hospital..."
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
              />

            </div>

            <div className="col-md-3">

              <select
                className="form-select"
                value={filterStatus}
                onChange={(e) =>
                  setFilterStatus(e.target.value)
                }
              >

                <option value="All">
                  All Status
                </option>

                <option value="Pending">
                  Pending
                </option>

                <option value="Approved">
                  Approved
                </option>

                <option value="Rejected">
                  Rejected
                </option>

              </select>

            </div>

            <div className="col-md-4 text-end">

              <h5>

                Total Requests :

                <span className="badge bg-primary ms-2">

                  {filteredRequests.length}

                </span>

              </h5>

            </div>

          </div>

          {/* Requests Table */}

          <table className="table table-bordered table-hover align-middle">

            <thead className="table-danger">

              <tr>

                <th>Hospital</th>

                <th>Blood Group</th>

                <th>Units</th>

                <th>Reason</th>

                <th>Required Date</th>

                <th>Status</th>

                <th>Approved By</th>

                <th>Approved Date</th>

                <th>Action</th>

              </tr>

            </thead>

            <tbody>

              {

                filteredRequests.length === 0 ?

                  <tr>

                    <td
                      colSpan="9"
                      className="text-center"
                    >

                      No Requests Found

                    </td>

                  </tr>

                  :

                  filteredRequests.map(request => (

                    <tr key={request.id}>

                      <td>

                        {request.hospitalName}

                      </td>

                      <td>

                        {request.bloodGroup}

                      </td>

                      <td>

                        {request.unitsRequested}

                      </td>

                      <td>

                        {request.reason}

                      </td>

                      <td>

                        {request.requiredDate}

                      </td>

                      <td>

                        {

                          request.status === "Pending"

                            ?

                            <span className="badge bg-warning text-dark">

                              Pending

                            </span>

                            :

                            request.status === "Approved"

                              ?

                              <span className="badge bg-success">

                                Approved

                              </span>

                              :

                              <span className="badge bg-danger">

                                Rejected

                              </span>

                        }

                      </td>

                      <td>

                        {request.approvedBy || "-"}

                      </td>

                      <td>

                        {request.approvedDate || "-"}

                      </td>

                      <td>

                        {

                          request.status === "Pending"

                          &&

                          <>

                            <button

                              className="btn btn-success btn-sm me-2"

                              onClick={() =>
                                approveRequest(request.id)
                              }

                            >

                              ✓ Approve

                            </button>

                            <button

                              className="btn btn-danger btn-sm"

                              onClick={() =>
                                rejectRequest(request.id)
                              }

                            >

                              ✕ Reject

                            </button>

                          </>

                        }

                      </td>

                    </tr>

                  ))

              }

            </tbody>

          </table>

        </div>

      </div>

    </AdminLayout>

  );

}

export default Requests;