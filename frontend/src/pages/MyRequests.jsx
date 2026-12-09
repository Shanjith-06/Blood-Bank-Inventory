import HospitalLayout from "../layouts/HospitalLayout";
import { useEffect, useState } from "react";
import api from "../services/api";

function MyRequests() {

  const hospitalName =
    sessionStorage.getItem("username");

  const [requests, setRequests] =
    useState([]);

  const loadRequests = async () => {

    try {

      const response =
        await api.get("/requests");

      const myRequests =
        response.data.filter(

          request =>

            request.hospitalName === hospitalName

        );

      setRequests(myRequests);

    }

    catch (error) {

      console.error(error);

    }

  };

  useEffect(() => {
    const refreshRequests = async () => {
      await loadRequests();
    };

    refreshRequests();
  }, []);

  return (

    <HospitalLayout>

      <h2 className="mb-4">

        My Blood Requests

      </h2>

      {

        requests.length === 0 &&

        <div className="alert alert-info">

          No Requests Found.

        </div>

      }

      <div className="row">

        {

          requests.map(request => (

            <div
              className="col-md-6 mb-4"
              key={request.id}
            >

              <div className="card shadow">

                <div className="card-body">

                  <h5 className="text-danger">

                    {request.bloodGroup}

                  </h5>

                  <hr/>

                  <p>

                    <b>Hospital :</b>

                    {" "}

                    {request.hospitalName}

                  </p>

                  <p>

                    <b>Units Requested :</b>

                    {" "}

                    {request.unitsRequested}

                  </p>

                  <p>

                    <b>Reason :</b>

                    {" "}

                    {request.reason}

                  </p>

                  <p>

                    <b>Required Date :</b>

                    {" "}

                    {request.requiredDate}

                  </p>

                  <p>

                    <b>Status :</b>

                    {" "}

                    {

                      request.status === "Pending"

                      ?

                      <span className="badge bg-warning">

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

                  </p>

                  {

                    request.status !== "Pending"

                    &&

                    <>

                      <p>

                        <b>Approved By :</b>

                        {" "}

                        {request.approvedBy}

                      </p>

                      <p>

                        <b>Approved Date :</b>

                        {" "}

                        {request.approvedDate}

                      </p>

                    </>

                  }

                </div>

              </div>

            </div>

          ))

        }

      </div>

    </HospitalLayout>

  );

}

export default MyRequests;