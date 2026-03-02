import React, { useState } from "react";

function App() {
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
  });

  const [submissions, setSubmissions] = useState([]);

  // Handle Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Email Validation
  const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  // Handle Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.firstname || !formData.lastname || !formData.email) {
      alert("All fields are required");
      return;
    }

    if (!isValidEmail(formData.email)) {
      alert("Invalid email format");
      return;
    }

    const existingIndex = submissions.findIndex(
      (item) => item.email === formData.email
    );

    if (existingIndex !== -1) {
      // Email exists → increment count
      const updatedSubmissions = [...submissions];
      updatedSubmissions[existingIndex].count += 1;
      setSubmissions(updatedSubmissions);
    } else {
      // New email → add new row
      setSubmissions([
        ...submissions,
        { ...formData, count: 1 },
      ]);
    }

    // Clear form
    setFormData({
      firstname: "",
      lastname: "",
      email: "",
    });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>User Form</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="firstname"
          placeholder="Firstname"
          value={formData.firstname}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="text"
          name="lastname"
          placeholder="Lastname"
          value={formData.lastname}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />
        <br /><br />

        <button type="submit">Submit</button>
      </form>

      <hr />

      <h3>Submissions</h3>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Firstname</th>
            <th>Lastname</th>
            <th>Email</th>
            <th>Submissions Count</th>
          </tr>
        </thead>
        <tbody>
          {submissions.map((item, index) => (
            <tr key={index}>
              <td>{item.firstname}</td>
              <td>{item.lastname}</td>
              <td>{item.email}</td>
              <td>{item.count}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;