import React, { useState } from "react";
import axios from "axios";

function App() {
  const [data, setData] = useState([]);

  const handleUpload = async (e) => {
    const formData = new FormData();
    formData.append("file", e.target.files[0]);

    const res = await axios.post("http://localhost:5000/process-csv", formData);
    setData(res.data);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>CSV Processor</h2>

      <input type="file" onChange={handleUpload} />

      <table border="1" style={{ marginTop: "20px" }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Salary</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={i}>
              <td>{row.name}</td>
              <td>{row.age}</td>
              <td>{row.salary}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default App;
