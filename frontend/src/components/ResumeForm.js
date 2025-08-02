import React, { useState } from "react";
import { PDFDownloadLink } from "@react-pdf/renderer";
import ResumePDF from "./ResumePDF";

const ResumeForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    education: "",
    experience: "",
    skills: "",
    projects: "",
    hobbies: "",
    languages: "",
    achievements: "",
    about: "",
    linkedin: "",
    github: "",
    website: "",
    address: "",
  });

  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [isGenerated, setIsGenerated] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const generateResume = async () => {
    setLoading(true);
    setIsGenerated(false);
    try {
      const response = await fetch("http://localhost:8000/generate-resume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      const result = typeof data === "object" ? data.output || JSON.stringify(data) : data;
      setOutput(result);
      setIsGenerated(true);
    } catch (error) {
      console.error("Error generating resume:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container my-4">
      <h2 className="text-center mb-4">Resume Generator</h2>

      <form className="row g-3">
        {Object.keys(formData).map((field) => (
          <div className="col-md-6" key={field}>
            <label className="form-label">
              {field.charAt(0).toUpperCase() + field.slice(1)}
            </label>
            <input
              type="text"
              className="form-control"
              name={field}
              value={formData[field]}
              onChange={handleChange}
              placeholder={`Enter ${field}`}
            />
          </div>
        ))}
      </form>

      <div className="text-center mt-4">
        <button className="btn btn-success" onClick={generateResume}>
          {loading ? "Generating..." : "Generate Resume"}
        </button>
      </div>

      {isGenerated && (
        <div className="mt-5">
          <h4>Generated Resume:</h4>
          <pre className="p-3 bg-light rounded border" style={{ whiteSpace: "pre-wrap" }}>
            {output}
          </pre>

          <PDFDownloadLink
            document={<ResumePDF content={output} />}
            fileName={`${formData.name || "resume"}.pdf`}
            className="btn btn-outline-primary mt-3"
          >
            {({ loading }) => (loading ? "Preparing PDF..." : "Download as PDF")}
          </PDFDownloadLink>
        </div>
      )}
    </div>
  );
};

export default ResumeForm;
