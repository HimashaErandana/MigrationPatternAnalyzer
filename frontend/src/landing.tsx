import React, { useState } from "react";
import type { ChangeEvent } from "react";


const FileUpload: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [response, setResponse] = useState<string>("");

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a file first!");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("http://127.0.0.1:8000/upload/", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      setResponse(JSON.stringify(data, null, 2));
    } catch (err) {
      console.error("Upload error:", err);
      setResponse("Error uploading file.");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Upload a File</h2>
      <input type="file" onChange={handleFileChange} />
      <button onClick={handleUpload} style={{ marginLeft: "10px" }}>
        Upload
      </button>
      {response && (
        <pre style={{ marginTop: "20px", backgroundColor: "#f0f0f0", padding: "10px" }}>
          {response}
        </pre>
      )}
    </div>
  );
};

export default FileUpload;
