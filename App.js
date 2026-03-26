import React from "react";
import Student from "./components/Student";
import "./App.css";
function App() {
  return (
    <div style={{ 
      backgroundColor: "#f0f8ff",
      textAlign: "center",
      padding: "20px"
    }}>
      
      <h1 style={{ 
        color: "blue",
        fontSize: "36px"
      }}>
        Niraj Pawar
      </h1>

      <h2>Second Year Engineering</h2>

      <p>
        Hello! I am a Second-year engineering student learning React.
        I am interested in web development and programming.
      </p>

      <Student />

    </div>
  );
}

export default App;