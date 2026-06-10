import MainLayout from "../layouts/MainLayout";
import { useState } from "react";
import jsPDF from "jspdf";

import certificateTemplate from "../assets/certificate-template.png";

function Certificate() {

  const [name, setName] =
    useState("");

  const [bloodGroup, setBloodGroup] =
    useState("");

  const [donationDate, setDonationDate] =
    useState("");

  const generateCertificate = () => {

    if (
      !name ||
      !bloodGroup ||
      !donationDate
    ) {

      alert(
        "Please fill all fields"
      );

      return;

    }

    const doc =
      new jsPDF(
        "landscape",
        "mm",
        "a4"
      );

    const img =
      new Image();

    img.src =
      certificateTemplate;

    img.onload = () => {

      doc.addImage(
        img,
        "PNG",
        0,
        0,
        297,
        210
      );

      doc.setTextColor(
        120,
        0,
        0
      );

      doc.setFont(
        "helvetica",
        "bold"
      );

      // Donor Name

      doc.setFontSize(30);

      doc.text(
        name.toUpperCase(),
        148,
        102,
        {
          align: "center"
        }
      );

      // Date

      doc.setFontSize(18);

      doc.text(
        `Issued On : ${donationDate}`,
        148,
        155,
        {
          align: "center"
        }
      );

      // Blood Group

      doc.setFontSize(18);

      doc.text(
        `Blood Group : ${bloodGroup}`,
        148,
        168,
        {
          align: "center"
        }
      );

      // Officer Name

      doc.setFontSize(18);

      doc.text(
        "Blood Bank Administrator",
        148,
        182,
        {
          align: "center"
        }
      );

      doc.save(
        `${name}_Certificate.pdf`
      );

    };

  };

  return (

    <MainLayout>

      <h2 className="mb-4">
        Blood Donation Certificate
      </h2>

      <div className="card p-4 shadow">

        <input
          type="text"
          placeholder="Donor Name"
          className="form-control mb-3"
          value={name}
          onChange={(e) =>
            setName(
              e.target.value
            )
          }
        />

        <select
          className="form-control mb-3"
          value={bloodGroup}
          onChange={(e) =>
            setBloodGroup(
              e.target.value
            )
          }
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

        <input
          type="date"
          className="form-control mb-3"
          value={donationDate}
          onChange={(e) =>
            setDonationDate(
              e.target.value
            )
          }
        />

        <button
          className="btn btn-success"
          onClick={
            generateCertificate
          }
        >
          Generate Professional Certificate
        </button>

      </div>

    </MainLayout>

  );

}

export default Certificate;