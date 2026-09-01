import React, { useState } from "react";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Registration Data:", formData);
    alert("Registration Successful!");
  };

  return (
    <div style={{ 
      display: "flex", 
      justifyContent: "center", 
      alignItems: "center", 
      height: "100vh", 
      backgroundColor: "#f4f4f4" 
    }}>
      <form 
        onSubmit={handleSubmit} 
        style={{ 
          background: "#fff", 
          padding: "30px", 
          borderRadius: "10px", 
          boxShadow: "0 0 10px rgba(0,0,0,0.1)" 
        }}
      >
        <h2 style={{ textAlign: "center" }}>Registration Page</h2>
        
        <label>Name:</label>
        <input 
          type="text" 
          name="name" 
          value={formData.name} 
          onChange={handleChange} 
          required 
          style={{ width: "100%", padding: "8px", margin: "10px 0" }}
        />

        <label>Email:</label>
        <input 
          type="email" 
          name="email" 
          value={formData.email} 
          onChange={handleChange} 
          required 
          style={{ width: "100%", padding: "8px", margin: "10px 0" }}
        />

        <label>Password:</label>
        <input 
          type="password" 
          name="password" 
          value={formData.password} 
          onChange={handleChange} 
          required 
          style={{ width: "100%", padding: "8px", margin: "10px 0" }}
        />

        <button 
          type="submit" 
          style={{ 
            width: "100%", 
            padding: "10px", 
            backgroundColor: "#007bff", 
            color: "#fff", 
            border: "none", 
            borderRadius: "5px", 
            cursor: "pointer" 
          }}
        >
          Register
        </button>
      </form>
    </div>
  );
}

export default App;
