import React, { useState } from "react";
import "./SortableTable.css";

function SortableTable() {
  const [data, setData] = useState([
    { name: "John", department: "HR", salary: 40000 },
    { name: "Asha", department: "IT", salary: 60000 },
    { name: "Ravi", department: "Finance", salary: 50000 },
    { name: "Priya", department: "Marketing", salary: 45000 },
  ]);

  const [sortOrder, setSortOrder] = useState("asc");

  const sortBy = (key) => {
    const sorted = [...data].sort((a, b) => {
      if (a[key] < b[key]) return sortOrder === "asc" ? -1 : 1;
      if (a[key] > b[key]) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });
    setData(sorted);
    setSortOrder(sortOrder === "asc" ? "desc" : "asc");
  };

  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th onClick={() => sortBy("name")}>Name</th>
            <th onClick={() => sortBy("department")}>Department</th>
            <th onClick={() => sortBy("salary")}>Salary</th>
          </tr>
        </thead>
        <tbody>
          {data.map((emp, index) => (
            <tr key={index}>
              <td>{emp.name}</td>
              <td>{emp.department}</td>
              <td>{emp.salary}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default SortableTable;
