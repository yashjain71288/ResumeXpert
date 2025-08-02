import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";

function OutputPreview() {
  const { output } = useContext(AppContext);

  return (
    <div className="container mt-5">
      <pre className="bg-light p-3">{output.resume}</pre>
      <pre className="bg-light p-3">{output.cover}</pre>
    </div>
  );
}

export default OutputPreview;
