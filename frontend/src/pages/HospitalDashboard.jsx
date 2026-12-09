import HospitalLayout from "../layouts/HospitalLayout";

function HospitalDashboard() {

  const hospitalName =
    sessionStorage.getItem("username");

  return (

    <HospitalLayout>

      <h2 className="mb-4">

        Welcome,

        {" "}

        {hospitalName}

      </h2>

      <div className="row">

        <div className="col-md-4 mb-4">

          <div className="card shadow text-center p-4">

            <h4>🩸</h4>

            <h5>

              Blood Availability

            </h5>

            <p>

              View available blood units.

            </p>

          </div>

        </div>

        <div className="col-md-4 mb-4">

          <div className="card shadow text-center p-4">

            <h4>📋</h4>

            <h5>

              Generate Request

            </h5>

            <p>

              Request blood from blood bank.

            </p>

          </div>

        </div>

        <div className="col-md-4 mb-4">

          <div className="card shadow text-center p-4">

            <h4>📦</h4>

            <h5>

              My Requests

            </h5>

            <p>

              Track request status.

            </p>

          </div>

        </div>

      </div>

    </HospitalLayout>

  );

}

export default HospitalDashboard;