import HospitalLayout from "../layouts/HospitalLayout";
import { useState } from "react";
import api from "../services/api";

function GenerateRequest() {

  const hospitalName =
    sessionStorage.getItem("username");

  const [request, setRequest] = useState({

    hospitalName: hospitalName,

    bloodGroup: "",

    unitsRequired: "",

    reason: "",

    requiredDate: ""

  });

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

        {

          ...request,

          status: "Pending"

        }

      );

      alert("Blood Request Sent Successfully");

      setRequest({

        hospitalName: hospitalName,

        bloodGroup: "",

        unitsRequired: "",

        reason: "",

        requiredDate: ""

      });

    }

    catch {

      alert("Unable to Send Request");

    }

  };

  return (

    <HospitalLayout>

      <h2 className="mb-4">

        Generate Blood Request

      </h2>

      <div className="card shadow p-4">

        <form onSubmit={handleSubmit}>

          <div className="mb-3">

            <label>

              Hospital Name

            </label>

            <input

              className="form-control"

              value={hospitalName}

              disabled

            />

          </div>

          <div className="mb-3">

            <label>

              Blood Group

            </label>

            <select

              className="form-control"

              name="bloodGroup"

              value={request.bloodGroup}

              onChange={handleChange}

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

            <label>

              Units Required

            </label>

            <input

              type="number"

              name="unitsRequired"

              className="form-control"

              value={request.unitsRequired}

              onChange={handleChange}

              required

            />

          </div>

          <div className="mb-3">

            <label>

              Reason

            </label>

            <textarea

              name="reason"

              className="form-control"

              rows="3"

              value={request.reason}

              onChange={handleChange}

              required

            />

          </div>

          <div className="mb-3">

            <label>

              Required Date

            </label>

            <input

              type="date"

              name="requiredDate"

              className="form-control"

              value={request.requiredDate}

              onChange={handleChange}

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

    </HospitalLayout>

  );

}

export default GenerateRequest;