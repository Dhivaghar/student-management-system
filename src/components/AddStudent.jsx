import React, { useState } from 'react';
import Select from 'react-select';
import { useTheme } from "../context/ThemeContext";

const departmentOptions = [
  { value: 'CSE', label: 'CSE' },
  { value: 'ECE', label: 'ECE' },
  { value: 'MECH', label: 'MECH' },
  { value: 'GEO', label: 'GEO' }
];

function AddStudent({ theme }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState(null);
  const [phone, setPhone] = useState("");
  const [dob, setDob] = useState("");
  const [photo, setPhoto] = useState(null);
  const [focus, setFocus] = useState({ name: false, email: false, phone: false, dob: false });

  const generatePassword = () => {
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    const numbers = "0123456789";
    let passLetters = "", passNumbers = "";
    for (let i = 0; i < 4; i++) passLetters += letters.charAt(Math.floor(Math.random() * letters.length));
    for (let i = 0; i < 4; i++) passNumbers += numbers.charAt(Math.floor(Math.random() * numbers.length));
    return passLetters + passNumbers;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newStudent = {
      id: Date.now(),
      name,
      email,
      department: department ? department.value : "",
      phone,
      dob,
      photo,
      password: generatePassword()
    };
    try {
      await fetch("http://localhost:3001/students", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newStudent)
      });
      alert("✅ Student added successfully!");
      setName(""); setEmail(""); setDepartment(null); setPhone(""); setDob(""); setPhoto(null);
    } catch (err) {
      console.error(err);
      alert("❌ Error adding student");
    }
  };

  // Theme-based styles
  const colors = {
    light: {
      background: "#ffffff",
      text: "#028273",
      inputBackground: "#ffffff",
      inputText: "#028273",
      inputFocusBg: "#028273",
      inputFocusText: "#ffffff",
      buttonBg: "#028273",
      buttonText: "#ffffff",
      selectBg: "#ffffff",
      selectText: "#028273"
    },
    dark: {
      background: "#1e1e1e",
      text: "#28d1b0",
      inputBackground: "#2c2c2c",
      inputText: "#28d1b0",
      inputFocusBg: "#28d1b0",
      inputFocusText: "#1e1e1e",
      buttonBg: "#28d1b0",
      buttonText: "#1e1e1e",
      selectBg: "#2c2c2c",
      selectText: "#28d1b0"
    }
  };

  const themeColors = colors[theme] || colors.light;

  const containerStyle = {
    width: "100%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    backgroundColor: themeColors.background,
    minHeight: "100vh",
    paddingBottom: "40px"
  };

  const headerStyle = {
    textAlign: "center",
    fontSize: "25px",
    color: themeColors.text,
    marginTop: "40px"
  };

  const inputStyle = {
  width: "100%",       // full width of parent
  maxWidth: "400px",   // limit max width
  height: "40px",
  padding: "0 10px",
  fontSize: "16px",
  borderRadius: "5px",
  border: `1px solid ${themeColors.text}`,
  boxSizing: "border-box",
  boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
  color: themeColors.inputText,
  backgroundColor: themeColors.inputBackground,
  outline: "none",
  transition: "background 0.2s, color 0.2s"
};

  const inputFocusStyle = {
    ...inputStyle,
    backgroundColor: themeColors.inputFocusBg,
    color: themeColors.inputFocusText,
    border: "none"
  };

  const fileInputStyle = {
    ...inputStyle,
    padding: "8px 10px",
    cursor: "pointer"
  };

  const submitStyle = {
    width: "400px",
    height: "40px",
    backgroundColor: themeColors.buttonBg,
    color: themeColors.buttonText,
    border: "none",
    borderRadius: "5px",
    fontSize: "18px",
    cursor: "pointer",
    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)"
  };

  const customSelectStyles = {
    control: (provided, state) => ({
      ...provided,
      width: "400px",
      height: "40px",
      borderRadius: "5px",
      border: `1px solid ${themeColors.text}`,
      backgroundColor: themeColors.selectBg,
      fontSize: "16px",
      boxShadow: state.isFocused ? `0 0 4px ${themeColors.text}66` : "0 2px 4px rgba(0,0,0,0.1)",
      cursor: "pointer",
      minHeight: "40px"
    }),
    valueContainer: (provided) => ({ ...provided, display: "flex", alignItems: "center", height: "100%", padding: "0 8px", flex: 1 }),
    placeholder: (provided) => ({ ...provided, color: themeColors.text, fontSize: "16px" }),
    singleValue: (provided) => ({ ...provided, color: themeColors.text, fontSize: "16px" }),
    indicatorsContainer: (provided) => ({ ...provided, display: "flex", alignItems: "center", height: "100%" }),
    dropdownIndicator: (provided) => ({ ...provided, padding: "0 8px", color: themeColors.text, cursor: "pointer" }),
    menu: (provided) => ({ ...provided, marginTop: "2px", borderRadius: "5px", backgroundColor: themeColors.selectBg, boxShadow: "0 2px 4px rgba(0,0,0,0.1)" }),
    option: (provided, state) => ({
      ...provided,
      padding: "10px",
      fontSize: "16px",
      backgroundColor: state.isFocused ? themeColors.text : themeColors.selectBg,
      color: state.isFocused ? themeColors.selectBg : themeColors.text,
      cursor: "pointer"
    })
  };

  return (
    <div style={containerStyle}>
      <h2 style={headerStyle}>Add Student</h2>
      <form style={{ display: "flex", flexDirection: "column", gap: "30px", alignItems: "center", paddingTop: "20px" }} onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={focus.name ? inputFocusStyle : inputStyle}
          onFocus={() => setFocus(f => ({ ...f, name: true }))}
          onBlur={() => setFocus(f => ({ ...f, name: false }))}
        />
        <input
          type="email"
          placeholder="Student Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={focus.email ? inputFocusStyle : inputStyle}
          onFocus={() => setFocus(f => ({ ...f, email: true }))}
          onBlur={() => setFocus(f => ({ ...f, email: false }))}
        />
        <Select
          options={departmentOptions}
          value={department}
          onChange={setDepartment}
          placeholder="Select Department"
          styles={customSelectStyles}
        />
        <input
          type="number"
          placeholder="Student Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
          style={focus.phone ? inputFocusStyle : inputStyle}
          onFocus={() => setFocus(f => ({ ...f, phone: true }))}
          onBlur={() => setFocus(f => ({ ...f, phone: false }))}
        />
        <input
          type="date"
          placeholder="Student Date of Birth"
          value={dob}
          onChange={(e) => setDob(e.target.value)}
          required
          style={focus.dob ? inputFocusStyle : inputStyle}
          onFocus={() => setFocus(f => ({ ...f, dob: true }))}
          onBlur={() => setFocus(f => ({ ...f, dob: false }))}
        />
        <input
          type="file"
          accept="image/*"
          capture="user"
          onChange={(e) => setPhoto(e.target.files[0]?.name || null)}
          required
          style={fileInputStyle}
        />
        <input type="submit" value="Submit" style={submitStyle} />
      </form>
    </div>
  );
}

export default AddStudent;
