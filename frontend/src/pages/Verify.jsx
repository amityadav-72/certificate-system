import { useState } from "react";
import axios from "axios";

export default function Verify() {
  const [certId, setCertId] = useState("");
  const [result, setResult] = useState(null);

  const verifyCertificate = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/certificates/verify/${certId}`
      );
      setResult(res.data);
    } catch (err) {
      setResult({ valid: false });
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Certificate Verification</h2>

      <input
        type="text"
        placeholder="Enter Certificate ID"
        value={certId}
        onChange={(e) => setCertId(e.target.value)}
      />

      <br /><br />

      <button onClick={verifyCertificate}>Verify</button>

      <br /><br />

      {result && (
        result.valid ? (
          <p style={{ color: "green" }}>
            ✅ Verified: {result.data.name}
          </p>
        ) : (
          <p style={{ color: "red" }}>
            ❌ Invalid Certificate
          </p>
        )
      )}
    </div>
  );
}