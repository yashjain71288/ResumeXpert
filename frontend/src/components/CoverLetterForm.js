import React, { useState } from "react";
import { PDFDownloadLink } from "@react-pdf/renderer";
import CoverPDF from "./CoverPDF";

const initialState = {
  name: "",
  email: "",
  phone: "",
  about: "",
  skills: "",
  experience: "",
  projects: "",
  achievements: "",
  company: "",
  position: "",
  manager: "",
  date: "",
  address: "",
  linkedin: "",
  github: "",
  website: "",
};

const CoverLetterForm = () => {
  const [formData, setFormData] = useState(initialState);
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const generateCoverLetter = async () => {
    setLoading(true);
    try {
      const response = await fetch("http://localhost:8000/generate-cover", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      setOutput(data.output || JSON.stringify(data));
    } catch (err) {
      console.error("Error generating cover letter:", err);
      setOutput("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container my-4">
      <h2>Cover Letter Generator</h2>
      <form className="row g-3">
        {Object.entries(formData).map(([key, value]) => (
          <div className="col-md-6" key={key}>
            <label className="form-label">
              {key.charAt(0).toUpperCase() + key.slice(1).replace(/_/g, " ")}
            </label>
            <input
              type={key === "email" ? "email" : key === "date" ? "date" : "text"}
              name={key}
              value={value}
              onChange={handleChange}
              className="form-control"
              placeholder={`Enter ${key}`}
            />
          </div>
        ))}
      </form>

      <div className="text-center mt-4">
        <button className="btn btn-primary" onClick={generateCoverLetter}>
          {loading ? "Generating..." : "Generate Cover Letter"}
        </button>
      </div>

      {output && (
        <div className="mt-5">
          <h4>Generated Cover Letter:</h4>
          <pre className="bg-light p-3 border rounded" style={{ whiteSpace: "pre-wrap" }}>
            {output}
          </pre>
          <PDFDownloadLink
            document={<CoverPDF content={output} />}
            fileName="cover_letter.pdf"
            className="btn btn-success mt-3"
          >
            {({ loading }) => (loading ? "Preparing PDF..." : "Download PDF")}
          </PDFDownloadLink>
        </div>
      )}
    </div>
  );
};

export default CoverLetterForm;
