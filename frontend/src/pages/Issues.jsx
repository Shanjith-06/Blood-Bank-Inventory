import MainLayout from "../layouts/MainLayout";
import { useState, useEffect } from "react";
import api from "../services/api";

function Issues() {

  const [issue, setIssue] = useState({
    hospitalName: "",
    bloodGroup: "",
    unitsIssued: "",
    issueDate: ""
  });

  const [issues, setIssues] =
    useState([]);

  useEffect(() => {
    fetchIssues();
  }, []);

  const fetchIssues = async () => {

    const response =
      await api.get("/issues");

    setIssues(response.data);

  };

  const handleChange = (e) => {

    setIssue({
      ...issue,
      [e.target.name]:
      e.target.value
    });

  };

  const handleSubmit =
  async (e) => {

    e.preventDefault();

    await api.post(
      "/issues",
      issue
    );

    alert(
      "Blood Issued Successfully"
    );

    fetchIssues();

  };

  return (

    <MainLayout>

      <h2>
        Blood Issues
      </h2>

      <div className="card p-4 shadow">

        <form
          onSubmit={
            handleSubmit
          }
        >

          <input
            type="text"
            name="hospitalName"
            placeholder="Hospital Name"
            className="form-control mb-3"
            onChange={handleChange}
          />

          <input
            type="text"
            name="bloodGroup"
            placeholder="Blood Group"
            className="form-control mb-3"
            onChange={handleChange}
          />

          <input
            type="number"
            name="unitsIssued"
            placeholder="Units Issued"
            className="form-control mb-3"
            onChange={handleChange}
          />

          <input
            type="date"
            name="issueDate"
            className="form-control mb-3"
            onChange={handleChange}
          />

          <button
            className="btn btn-danger"
          >
            Issue Blood
          </button>

        </form>

      </div>

      <div className="card mt-4 shadow">

        <div className="card-body">

          <table
            className="table"
          >

            <thead>

              <tr>

                <th>Hospital</th>
                <th>Blood Group</th>
                <th>Units</th>
                <th>Date</th>

              </tr>

            </thead>

            <tbody>

              {

                issues.map(
                  (i) => (

                  <tr key={i.id}>

                    <td>
                      {i.hospitalName}
                    </td>

                    <td>
                      {i.bloodGroup}
                    </td>

                    <td>
                      {i.unitsIssued}
                    </td>

                    <td>
                      {i.issueDate}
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

export default Issues;