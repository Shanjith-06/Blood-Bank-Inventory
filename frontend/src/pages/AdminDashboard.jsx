import MainLayout from "../layouts/MainLayout";
import { useEffect, useState } from "react";
import api from "../services/api";

import BloodInventoryChart from "../components/charts/BloodInventoryChart";
import RequestStatusChart from "../components/charts/RequestStatusChart";
import BloodStockCard from "../components/BloodStockCard";

function AdminDashboard() {

    const [donors, setDonors] = useState([]);
    const [hospitals, setHospitals] = useState([]);
    const [inventory, setInventory] = useState([]);
    const [requests, setRequests] = useState([]);

    const loadDashboard = async () => {

        try {

            const donorResponse = await api.get("/donors");
            const hospitalResponse = await api.get("/hospitals");
            const inventoryResponse = await api.get("/inventory");
            const requestResponse = await api.get("/requests");

            setDonors(donorResponse.data);
            setHospitals(hospitalResponse.data);
            setInventory(inventoryResponse.data);
            setRequests(requestResponse.data);

        } catch (error) {

            console.error(error);

        }

    };

    useEffect(() => {
        const fetchDashboard = async () => {
            await loadDashboard();
        };

        fetchDashboard();
    }, []);

    const totalBloodUnits = inventory.reduce(

        (sum, item) => sum + item.unitsAvailable,

        0

    );

    const pending = requests.filter(

        request => request.status === "Pending"

    ).length;

    const approved = requests.filter(

        request => request.status === "Approved"

    ).length;

    const rejected = requests.filter(

        request => request.status === "Rejected"

    ).length;

    const lowStock = inventory.filter(

        item => item.unitsAvailable < 10

    );

    return (

        <MainLayout>

            {/* Welcome */}

            <div className="alert alert-danger shadow mb-4">

                <h3>

                    👋 Welcome Administrator

                </h3>

                <p className="mb-0">

                    Blood Bank Inventory Management System

                </p>

            </div>

            {/* Dashboard Cards */}

            <div className="row">

                <div className="col-md-3 mb-4">

                    <div className="card shadow bg-primary text-white">

                        <div className="card-body text-center">

                            <h5>Total Donors</h5>

                            <h2>{donors.length}</h2>

                        </div>

                    </div>

                </div>

                <div className="col-md-3 mb-4">

                    <div className="card shadow bg-success text-white">

                        <div className="card-body text-center">

                            <h5>Total Hospitals</h5>

                            <h2>{hospitals.length}</h2>

                        </div>

                    </div>

                </div>

                <div className="col-md-3 mb-4">

                    <div className="card shadow bg-danger text-white">

                        <div className="card-body text-center">

                            <h5>Total Blood Units</h5>

                            <h2>{totalBloodUnits}</h2>

                        </div>

                    </div>

                </div>

                <div className="col-md-3 mb-4">

                    <div className="card shadow bg-warning">

                        <div className="card-body text-center">

                            <h5>Pending Requests</h5>

                            <h2>{pending}</h2>

                        </div>

                    </div>

                </div>

            </div>

            {/* Charts */}

            <div className="row">

                <div className="col-lg-7 mb-4">

                    <div className="card shadow">

                        <div className="card-header bg-danger text-white">

                            Blood Inventory

                        </div>

                        <div className="card-body">

                            <BloodInventoryChart

                                inventory={inventory}

                            />

                        </div>

                    </div>

                </div>

                <div className="col-lg-5 mb-4">

                    <div className="card shadow">

                        <div className="card-header bg-primary text-white">

                            Request Status

                        </div>

                        <div className="card-body">

                            <RequestStatusChart

                                pending={pending}

                                approved={approved}

                                rejected={rejected}

                            />

                        </div>

                    </div>

                </div>

            </div>

            {/* Blood Stock */}

            <div className="mb-4">

                <BloodStockCard

                    inventory={inventory}

                />

            </div>

            {/* Bottom Cards */}

            <div className="row">

                <div className="col-md-4 mb-4">

                    <div className="card shadow">

                        <div className="card-header bg-success text-white">

                            Approved Requests

                        </div>

                        <div className="card-body text-center">

                            <h1 className="text-success">

                                {approved}

                            </h1>

                        </div>

                    </div>

                </div>

                <div className="col-md-4 mb-4">

                    <div className="card shadow">

                        <div className="card-header bg-danger text-white">

                            Rejected Requests

                        </div>

                        <div className="card-body text-center">

                            <h1 className="text-danger">

                                {rejected}

                            </h1>

                        </div>

                    </div>

                </div>

                <div className="col-md-4 mb-4">

                    <div className="card shadow">

                        <div className="card-header bg-dark text-white">

                            ⚠ Low Stock Alert

                        </div>

                        <div className="card-body">

                            {

                                lowStock.length === 0 ?

                                    <div className="alert alert-success">

                                        ✔ All Blood Groups are Sufficient

                                    </div>

                                    :

                                    lowStock.map(item => (

                                        <div

                                            key={item.id}

                                            className="alert alert-danger"

                                        >

                                            <strong>

                                                {item.bloodGroup}

                                            </strong>

                                            {" - "}

                                            {item.unitsAvailable} Units Left

                                        </div>

                                    ))

                            }

                        </div>

                    </div>

                </div>

            </div>

            {/* Recent Requests */}

            <div className="card shadow">

                <div className="card-header bg-danger text-white">

                    Recent Blood Requests

                </div>

                <div className="card-body">

                    <table className="table table-hover">

                        <thead>

                            <tr>

                                <th>Hospital</th>

                                <th>Blood Group</th>

                                <th>Units</th>

                                <th>Status</th>

                            </tr>

                        </thead>

                        <tbody>

                            {

                                requests.length === 0 ?

                                    <tr>

                                        <td

                                            colSpan="4"

                                            className="text-center"

                                        >

                                            No Requests Available

                                        </td>

                                    </tr>

                                    :

                                    requests

                                        .slice(-5)

                                        .reverse()

                                        .map(request => (

                                            <tr

                                                key={request.id}

                                            >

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

export default AdminDashboard;