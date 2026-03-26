import { useState } from "react";
import axios from "axios";

export default function AdminUpload() {
  const [template, setTemplate] = useState(null);
  const [excel, setExcel] = useState(null);

  const handleSubmit = async () => {
    const formData = new FormData();
    formData.append("template", template);
    formData.append("excel", excel);

    await axios.post(
      "http://localhost:5000/api/certificates/generate",
      formData
    );

    alert("Certificates Sent!");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Admin Upload</h2>

      <input type="file" onChange={(e) => setTemplate(e.target.files[0])} />
      <br /><br />

      <input type="file" onChange={(e) => setExcel(e.target.files[0])} />
      <br /><br />

      <button onClick={handleSubmit}>Upload & Send</button>
    </div>
  );
}