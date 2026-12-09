import MainLayout from "../layouts/MainLayout";
import { useEffect, useState } from "react";
import api from "../services/api";

function HospitalPortal() {

    const hospitalName = sessionStorage.getItem("username");

    const [bloodGroup, setBloodGroup] = useState("");
    const [unitsRequested, setUnitsRequested] = useState("");
    const [reason, setReason] = useState("");
    const [requiredDate, setRequiredDate] = useState("");

    const [requests, setRequests] = useState([]);

    const loadRequests = async () => {

        try {

            const response = await api.get("/requests");

            const hospitalRequests = response.data.filter(

                request => request.hospitalName === hospitalName

            );

            setRequests(hospitalRequests);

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

    const submitRequest = async (e) => {

        e.preventDefault();

        try {

            await api.post("/requests", {

                hospitalName,
                bloodGroup,
                unitsRequested: Number(unitsRequested),
                reason,
                requiredDate,
                requestDate: new Date().toLocaleDateString(),
                status: "Pending"

            });

            alert("Blood Request Submitted Successfully!");

            setBloodGroup("");
            setUnitsRequested("");
            setReason("");
            setRequiredDate("");

            loadRequests();

        } catch (error) {

            console.error(error);

            alert("Unable to submit request.");

        }

    };

    const pending =
        requests.filter(r => r.status === "Pending").length;

    const approved =
        requests.filter(r => r.status === "Approved").length;

    const rejected =
        requests.filter(r => r.status === "Rejected").length;

    return (

        <MainLayout>

            <h2 className="mb-4">

                Welcome, {hospitalName}

            </h2>

            {/* Dashboard Cards */}

            <div className="row mb-4">

                <div className="col-md-4">

                    <div className="card bg-warning text-white shadow">

                        <div className="card-body text-center">

                            <h5>Pending Requests</h5>

                            <h2>{pending}</h2>

                        </div>

                    </div>

                </div>

                <div className="col-md-4">

                    <div className="card bg-success text-white shadow">

                        <div className="card-body text-center">

                            <h5>Approved</h5>

                            <h2>{approved}</h2>

                        </div>

                    </div>

                </div>

                <div className="col-md-4">

                    <div className="card bg-danger text-white shadow">

                        <div className="card-body text-center">

                            <h5>Rejected</h5>

                            <h2>{rejected}</h2>

                        </div>

                    </div>

                </div>

            </div>

            {/* Generate Request */}

            <div className="card shadow mb-4">

                <div className="card-header bg-primary text-white">

                    <h4 className="mb-0">

                        Generate Blood Request

                    </h4>

                </div>

                <div className="card-body">

                    <form onSubmit={submitRequest}>

                        <div className="mb-3">

                            <label className="form-label">

                                Hospital Name

                            </label>

                            <input
                                className="form-control"
                                value={hospitalName}
                                disabled
                            />

                        </div>

                        <div className="mb-3">

                            <label className="form-label">

                                Blood Group

                            </label>

                            <select
                                className="form-select"
                                value={bloodGroup}
                                onChange={(e) =>
                                    setBloodGroup(e.target.value)
                                }
                                required
                            >

                                <option value="">
                                    Select Blood Group
                                </option>

                                <option>A+</option>
                                <option>A-</option>
                                <option>B+</option>
                                <option>B-</option>
                                <option>AB+</option>
                                <option>AB-</option>
                                <option>O+</option>
                                <option>O-</option>

                            </select>

                        </div>

                        <div className="mb-3">

                            <label className="form-label">

                                Units Required

                            </label>

                            <input
                                type="number"
                                min="1"
                                className="form-control"
                                value={unitsRequested}
                                onChange={(e) =>
                                    setUnitsRequested(e.target.value)
                                }
                                required
                            />

                        </div>

                        <div className="mb-3">

                            <label className="form-label">

                                Reason

                            </label>

                            <textarea
                                rows="3"
                                className="form-control"
                                value={reason}
                                onChange={(e) =>
                                    setReason(e.target.value)
                                }
                                required
                            />

                        </div>

                        <div className="mb-3">

                            <label className="form-label">

                                Required Date

                            </label>

                            <input
                                type="date"
                                className="form-control"
                                value={requiredDate}
                                onChange={(e) =>
                                    setRequiredDate(e.target.value)
                                }
                                required
                            />

                        </div>

                        <button
                            className="btn btn-primary"
                        >

                            Submit Request

                        </button>

                    </form>

                </div>

            </div>

            {/* My Requests */}

            <div className="card shadow">

                <div className="card-header bg-danger text-white">

                    <h4 className="mb-0">

                        My Blood Requests

                    </h4>

                </div>

                <div className="card-body">

                    <table className="table table-bordered table-hover">

                        <thead className="table-light">

                            <tr>

                                <th>Blood Group</th>
                                <th>Units</th>
                                <th>Reason</th>
                                <th>Required Date</th>
                                <th>Status</th>
                                <th>Approved By</th>

                            </tr>

                        </thead>

                        <tbody>

                            {

                                requests.length === 0 ?

                                    <tr>

                                        <td
                                            colSpan="6"
                                            className="text-center"
                                        >

                                            No Requests Found

                                        </td>

                                    </tr>

                                    :

                                    requests.map(request => (

                                        <tr key={request.id}>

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

                                                    request.status === "Pending" ?

                                                        <span className="badge bg-warning text-dark">

                                                            Pending

                                                        </span>

                                                        :

                                                        request.status === "Approved" ?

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

                                        </tr>

                                    ))

                            }

                        </tbody>

                    </table>

                </div>

            </div>

        </MainLayout>

    );

}

export default HospitalPortal;