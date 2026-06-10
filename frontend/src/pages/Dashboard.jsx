import MainLayout from "../layouts/MainLayout";
import { useState, useEffect } from "react";
import api from "../services/api";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend
} from "recharts";

import jsPDF from "jspdf";

function Dashboard() {

  const [totalDonors, setTotalDonors] =
    useState(0);

  const [totalHospitals, setTotalHospitals] =
    useState(0);

  const [totalBloodUnits, setTotalBloodUnits] =
    useState(0);

  const [bloodStock, setBloodStock] =
    useState({});

  const [lowStockCount, setLowStockCount] =
    useState(0);

  const [pendingRequests, setPendingRequests] =
    useState(0);

  useEffect(() => {

    loadDashboardData();

    const interval =
      setInterval(
        loadDashboardData,
        30000
      );

    return () =>
      clearInterval(interval);

  }, []);

  const loadDashboardData = async () => {

    try {

      const donorResponse =
        await api.get("/donors");

      const hospitalResponse =
        await api.get("/hospitals");

      const inventoryResponse =
        await api.get("/inventory");

      const requestResponse =
        await api.get("/requests");

      setTotalDonors(
        donorResponse.data.length
      );

      setTotalHospitals(
        hospitalResponse.data.length
      );

      const inventory =
        inventoryResponse.data || [];

      const totalUnits =
        inventory.reduce(
          (sum, item) =>
            sum +
            Number(
              item.unitsAvailable
            ),
          0
        );

      setTotalBloodUnits(
        totalUnits
      );

      const stock = {};

      inventory.forEach((item) => {

        stock[
          item.bloodGroup
        ] =
          Number(
            item.unitsAvailable
          );

      });

      setBloodStock(stock);

      const lowStock =
        inventory.filter(
          item =>
            Number(
              item.unitsAvailable
            ) < 10
        ).length;

      setLowStockCount(
        lowStock
      );

      const pending =
        requestResponse.data.filter(
          r =>
            r.status ===
            "Pending"
        ).length;

      setPendingRequests(
        pending
      );

    } catch (error) {

      console.error(error);

    }

  };

  const downloadDashboardSummary = () => {

    const doc =
      new jsPDF();

    doc.setFontSize(20);

    doc.text(
      "Blood Bank Dashboard Summary",
      20,
      20
    );

    doc.setFontSize(12);

    doc.text(
      `Total Donors: ${totalDonors}`,
      20,
      50
    );

    doc.text(
      `Total Hospitals: ${totalHospitals}`,
      20,
      70
    );

    doc.text(
      `Total Blood Units: ${totalBloodUnits}`,
      20,
      90
    );

    doc.text(
      `Pending Requests: ${pendingRequests}`,
      20,
      110
    );

    doc.text(
      `Low Stock Alerts: ${lowStockCount}`,
      20,
      130
    );

    doc.save(
      "Dashboard_Summary.pdf"
    );

  };

  const chartData =
    Object.entries(
      bloodStock
    ).map(
      ([group, units]) => ({
        bloodGroup: group,
        units: Number(units)
      })
    );

  const COLORS = [
    "#dc3545",
    "#0d6efd",
    "#198754",
    "#ffc107",
    "#6f42c1",
    "#fd7e14",
    "#20c997",
    "#6c757d"
  ];

  return (

    <MainLayout>

      <div className="d-flex justify-content-between align-items-center mb-4">

        <h2>
          Dashboard
        </h2>

        <button
          className="btn btn-success"
          onClick={downloadDashboardSummary}
        >
          Download Dashboard Summary
        </button>

      </div>

      <div className="row">

        <div className="col-md-3 mb-3">

          <div className="card shadow p-3 text-center">

            <h5>
              Total Donors
            </h5>

            <h2>
              {totalDonors}
            </h2>

          </div>

        </div>

        <div className="col-md-3 mb-3">

          <div className="card shadow p-3 text-center">

            <h5>
              Total Hospitals
            </h5>

            <h2>
              {totalHospitals}
            </h2>

          </div>

        </div>

        <div className="col-md-3 mb-3">

          <div className="card shadow p-3 text-center">

            <h5>
              Total Blood Units
            </h5>

            <h2>
              {totalBloodUnits}
            </h2>

          </div>

        </div>

        <div className="col-md-3 mb-3">

          <div className="card shadow p-3 text-center">

            <h5>
              Pending Requests
            </h5>

            <h2>
              {pendingRequests}
            </h2>

          </div>

        </div>

        <div className="col-md-3 mb-3">

          <div className="card shadow p-3 text-center">

            <h5>
              Low Stock Alerts
            </h5>

            <h2>
              {lowStockCount}
            </h2>

          </div>

        </div>

      </div>

      {

        lowStockCount > 0 &&

        <div className="alert alert-danger">

          Warning:
          {" "}
          {lowStockCount}
          {" "}
          Blood Group(s) have low stock.

        </div>

      }

      {

        pendingRequests > 0 &&

        <div className="alert alert-warning">

          Attention:
          {" "}
          {pendingRequests}
          {" "}
          Pending Blood Request(s).

        </div>

      }

      <div className="card shadow mt-3">

        <div className="card-body">

          <h4>
            Blood Stock Summary
          </h4>

          <table className="table table-bordered">

            <thead>

              <tr>

                <th>
                  Blood Group
                </th>

                <th>
                  Units Available
                </th>

                <th>
                  Status
                </th>

              </tr>

            </thead>

            <tbody>

              {

                Object.entries(
                  bloodStock
                ).map(
                  ([group, units]) => (

                    <tr key={group}>

                      <td>
                        {group}
                      </td>

                      <td>
                        {units}
                      </td>

                      <td>

                        {

                          units < 10 ?

                            <span className="badge bg-danger">
                              Low Stock
                            </span>

                            :

                            <span className="badge bg-success">
                              Available
                            </span>

                        }

                      </td>

                    </tr>

                  )
                )

              }

            </tbody>

          </table>

        </div>

      </div>

      <div className="card shadow mt-4">

        <div className="card-body">

          <h4>
            Blood Stock Bar Chart
          </h4>

          <ResponsiveContainer
            width="100%"
            height={350}
          >

            <BarChart data={chartData}>

              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="bloodGroup" />

              <YAxis />

              <Tooltip />

              <Legend />

              <Bar
                dataKey="units"
                fill="#dc3545"
              />

            </BarChart>

          </ResponsiveContainer>

        </div>

      </div>

      <div className="card shadow mt-4">

        <div className="card-body">

          <h4>
            Blood Stock Distribution
          </h4>

          <ResponsiveContainer
            width="100%"
            height={400}
          >

            <PieChart>

              <Pie
                data={chartData}
                dataKey="units"
                nameKey="bloodGroup"
                outerRadius={150}
                label
              >

                {

                  chartData.map(
                    (entry, index) => (

                      <Cell
                        key={index}
                        fill={
                          COLORS[
                            index %
                            COLORS.length
                          ]
                        }
                      />

                    )
                  )

                }

              </Pie>

              <Tooltip />

            </PieChart>

          </ResponsiveContainer>

        </div>

      </div>

    </MainLayout>

  );

}

export default Dashboard;