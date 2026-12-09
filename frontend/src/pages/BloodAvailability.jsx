import HospitalLayout from "../layouts/HospitalLayout";
import { useState, useEffect } from "react";
import api from "../services/api";

function BloodAvailability() {

  const [inventory, setInventory] =
    useState([]);

  const fetchInventory = async () => {

    const response =
      await api.get("/inventory");

    setInventory(
      response.data
    );

  };

  useEffect(() => {
    const loadInventory = async () => {
      await fetchInventory();
    };

    loadInventory();
  }, []);

  return (

    <HospitalLayout>

      <h2 className="mb-4">

        Blood Availability

      </h2>

      <table className="table table-bordered">

        <thead>

          <tr>

            <th>

              Blood Group

            </th>

            <th>

              Units Available

            </th>

          </tr>

        </thead>

        <tbody>

          {

            inventory.map(item => (

              <tr key={item.id}>

                <td>

                  {item.bloodGroup}

                </td>

                <td>

                  {item.unitsAvailable}

                </td>

              </tr>

            ))

          }

        </tbody>

      </table>

    </HospitalLayout>

  );

}

export default BloodAvailability;