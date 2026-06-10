import MainLayout from "../layouts/MainLayout";
import { useState, useEffect } from "react";
import api from "../services/api";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

function Reports() {

  const [donors, setDonors] = useState([]);
  const [hospitals, setHospitals] = useState([]);
  const [inventory, setInventory] = useState([]);
  const [requests, setRequests] = useState([]);
  const [issues, setIssues] = useState([]);

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = async () => {

    try {

      const donorRes =
        await api.get("/donors");

      const hospitalRes =
        await api.get("/hospitals");

      const inventoryRes =
        await api.get("/inventory");

      const requestRes =
        await api.get("/requests");

      const issueRes =
        await api.get("/issues");

      setDonors(donorRes.data || []);
      setHospitals(hospitalRes.data || []);
      setInventory(inventoryRes.data || []);
      setRequests(requestRes.data || []);
      setIssues(issueRes.data || []);

    } catch (error) {

      console.error(error);

    }

  };

  const downloadDonorReport = () => {

    const doc = new jsPDF();

    doc.text(
      "Donor Report",
      14,
      15
    );

    autoTable(doc, {
      head: [[
        "Name",
        "Blood Group",
        "Phone",
        "Email"
      ]],
      body: donors.map((d) => [
        d.name,
        d.bloodGroup,
        d.phone,
        d.email
      ])
    });

    doc.save(
      "Donor_Report.pdf"
    );

  };

  const downloadHospitalReport = () => {

    const doc = new jsPDF();

    doc.text(
      "Hospital Report",
      14,
      15
    );

    autoTable(doc, {
      head: [[
        "Hospital",
        "Contact Person",
        "Phone",
        "Email"
      ]],
      body: hospitals.map((h) => [
        h.hospitalName,
        h.contactPerson,
        h.phone,
        h.email
      ])
    });

    doc.save(
      "Hospital_Report.pdf"
    );

  };

  const downloadInventoryReport = () => {

    const doc = new jsPDF();

    doc.text(
      "Inventory Report",
      14,
      15
    );

    autoTable(doc, {
      head: [[
        "Blood Group",
        "Units Available"
      ]],
      body: inventory.map((i) => [
        i.bloodGroup,
        i.unitsAvailable
      ])
    });

    doc.save(
      "Inventory_Report.pdf"
    );

  };

  const downloadRequestReport = () => {

    const doc = new jsPDF();

    doc.text(
      "Blood Request Report",
      14,
      15
    );

    autoTable(doc, {
      head: [[
        "Hospital",
        "Blood Group",
        "Units",
        "Status"
      ]],
      body: requests.map((r) => [
        r.hospitalName,
        r.bloodGroup,
        r.unitsRequested,
        r.status
      ])
    });

    doc.save(
      "Request_Report.pdf"
    );

  };

  return (

    <MainLayout>

      <h2 className="mb-4">
        Reports Module
      </h2>

      <div className="row">

        <div className="col-md-4 mb-3">
          <div className="card p-3 shadow">
            <h5>Total Donors</h5>
            <h2>{donors.length}</h2>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card p-3 shadow">
            <h5>Total Hospitals</h5>
            <h2>{hospitals.length}</h2>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card p-3 shadow">
            <h5>Total Requests</h5>
            <h2>{requests.length}</h2>
          </div>
        </div>

        <div className="col-md-6 mb-3">
          <div className="card p-3 shadow">
            <h5>Total Blood Stock Records</h5>
            <h2>{inventory.length}</h2>
          </div>
        </div>

        <div className="col-md-6 mb-3">
          <div className="card p-3 shadow">
            <h5>Total Blood Issues</h5>
            <h2>{issues.length}</h2>
          </div>
        </div>

      </div>

      <div className="card shadow p-4 mt-4">

        <h4 className="mb-3">
          Download Reports
        </h4>

        <button
          className="btn btn-primary me-2 mb-2"
          onClick={downloadDonorReport}
        >
          Donor Report PDF
        </button>

        <button
          className="btn btn-success me-2 mb-2"
          onClick={downloadHospitalReport}
        >
          Hospital Report PDF
        </button>

        <button
          className="btn btn-warning me-2 mb-2"
          onClick={downloadInventoryReport}
        >
          Inventory Report PDF
        </button>

        <button
          className="btn btn-danger mb-2"
          onClick={downloadRequestReport}
        >
          Request Report PDF
        </button>

      </div>

    </MainLayout>

  );

}

export default Reports;