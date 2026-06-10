import MainLayout from "../layouts/MainLayout";
import { useState, useEffect } from "react";
import api from "../services/api";

function Inventory() {

  const [inventory, setInventory] = useState({
    bloodGroup: "",
    unitsAvailable: "",
    collectionDate: "",
    expiryDate: ""
  });

  const [inventories, setInventories] = useState([]);

  useEffect(() => {
    fetchInventory();
  }, []);

  const fetchInventory = async () => {

    try {

      const response =
        await api.get("/inventory");

      setInventories(response.data);

    } catch (error) {

      console.error(error);

    }

  };

  const handleChange = (e) => {

    setInventory({
      ...inventory,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await api.post(
        "/inventory",
        inventory
      );

      alert(
        "Blood Stock Added Successfully"
      );

      setInventory({
        bloodGroup: "",
        unitsAvailable: "",
        collectionDate: "",
        expiryDate: ""
      });

      fetchInventory();

    } catch (error) {

      console.error(error);

      alert(
        "Error Adding Blood Stock"
      );

    }

  };

  return (

    <MainLayout>

      <h2 className="mb-4">
        Blood Inventory
      </h2>

      <div className="card p-4 shadow">

        <form onSubmit={handleSubmit}>

          <div className="row">

            <div className="col-md-6 mb-3">

              <select
                name="bloodGroup"
                className="form-control"
                value={inventory.bloodGroup}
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

            </div>

            <div className="col-md-6 mb-3">

              <input
                type="number"
                name="unitsAvailable"
                placeholder="Units Available"
                className="form-control"
                value={inventory.unitsAvailable}
                onChange={handleChange}
              />

            </div>

            <div className="col-md-6 mb-3">

              <label className="form-label">
                Collection Date
              </label>

              <input
                type="date"
                name="collectionDate"
                className="form-control"
                value={inventory.collectionDate}
                onChange={handleChange}
              />

            </div>

            <div className="col-md-6 mb-3">

              <label className="form-label">
                Expiry Date
              </label>

              <input
                type="date"
                name="expiryDate"
                className="form-control"
                value={inventory.expiryDate}
                onChange={handleChange}
              />

            </div>

            <div className="col-md-12">

              <button
                type="submit"
                className="btn btn-danger"
              >
                Add Blood Stock
              </button>

            </div>

          </div>

        </form>

      </div>

      <div className="card shadow mt-4">

        <div className="card-body">

          <h4 className="mb-3">
            Blood Inventory
          </h4>

          <table className="table table-bordered table-striped">

            <thead className="table-dark">

              <tr>

                <th>Blood Group</th>
                <th>Units</th>
                <th>Collection Date</th>
                <th>Expiry Date</th>
                <th>Status</th>

              </tr>

            </thead>

            <tbody>

              {
                inventories.length > 0 ?

                  inventories.map((item) => (

                    <tr key={item.id}>

                      <td>{item.bloodGroup}</td>

                      <td>{item.unitsAvailable}</td>

                      <td>{item.collectionDate}</td>

                      <td>{item.expiryDate}</td>

                      <td>

                        {
                          item.unitsAvailable < 10 ?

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

                  ))

                  :

                  <tr>

                    <td
                      colSpan="5"
                      className="text-center"
                    >
                      No Inventory Found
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

export default Inventory;