import React, { useState } from 'react';
import Select from 'react-select';
import '../styles/AddStudent.css';

const departmentOptions = [
  { value: 'CSE', label: 'CSE' },
  { value: 'ECE', label: 'ECE' },
  { value: 'MECH', label: 'MECH' },
  { value: 'GEO', label: 'GEO' }
];


const customStyles = {
  control: (provided, state) => ({
    width: "400px",
    height: "40px",
    borderRadius: "5px",
    border: "1px solid #028273",
    backgroundColor: "white",   // ✅ always white
    fontSize: "16px",
    display: "flex",
    alignItems: "center",
    padding: "0 8px",
    boxShadow: state.isFocused
      ? "0 0 4px rgba(2, 130, 115, 0.6)"
      : "0 2px 4px rgba(0,0,0,0.1)",
    cursor: "pointer",
  }),

  valueContainer: () => ({
    display: "flex",
    alignItems: "center",
    height: "100%",
    padding: "0 8px",
    flex: 1,
  }),

  placeholder: () => ({
    color: "#028273",    // ✅ always green
    fontSize: "16px",
  }),

  singleValue: () => ({
    color: "#028273",    // ✅ always green
    fontSize: "16px",
  }),

  indicatorsContainer: () => ({
    display: "flex",
    alignItems: "center",
    height: "100%",
  }),

  dropdownIndicator: () => ({
    padding: "0 8px",
    color: "#028273",   // ✅ always green
    cursor: "pointer",
  }),

  menu: () => ({
    marginTop: "2px",
    borderRadius: "5px",
    backgroundColor: "white",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
  }),

  option: (provided, state) => ({
    padding: "10px",
    fontSize: "16px",
    backgroundColor: state.isFocused ? "#028273" : "white",  // ✅ green only on hover
    color: state.isFocused ? "white" : "#028273",            // ✅ text turns white only on hover
    cursor: "pointer",
  }),
};






function AddStudent(){

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState(null);
  const [phone, setPhone] = useState("");
  const [dob, setDob] = useState("");
  const [photo, setPhoto] = useState(null);

  const generatePassword = () => {
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
  const numbers = "0123456789";

  let passLetters = "";
  for (let i = 0; i < 4; i++) {
    passLetters += letters.charAt(Math.floor(Math.random() * letters.length));
  }

  let passNumbers = "";
  for (let i = 0; i < 4; i++) {
    passNumbers += numbers.charAt(Math.floor(Math.random() * numbers.length));
  }

  return passLetters + passNumbers; // Example: AbCd1234
};


  const handleSubmit = async (e) => {
    e.preventDefault();

    const newStudent = {
      id: Date.now(), // unique id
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

      // reset form
      setName("");
      setEmail("");
      setDepartment(null);
      setPhone("");
      setDob("");
      setPhoto(null);
    } catch (err) {
      console.error(err);
      alert("❌ Error adding student");
    }
  };

  return(
        <div className="add-student-container">
            <h2>Add Student</h2>
            <div className="add-student-form">
                <form onSubmit={handleSubmit}>
                    <input 
                      type="text"
                      placeholder="Student Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required/>
                    <input 
                      type="email"
                      placeholder="Student Email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required/>
                    <Select
                        options={departmentOptions}
                        value={department}
                        onChange={setDepartment}
                        placeholder="Select Department"
                        className="react-select-container"
                        styles={customStyles}
                        classNamePrefix="react-select"
                    />
                    <input
                      type="number"
                      placeholder="Student Phone Number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required/>
                    <input
                      type="date"
                      placeholder="Student Date of Birth"
                      value={dob}
                      onChange={(e) => setDob(e.target.value)}
                      required
                      />
                    <input
                      type="file"
                      accept="image/*"
                      capture="user"
                      placeholder="Capture Photo"
                      onChange={(e) => setPhoto(e.target.files[0]?.name || null)}
                      required
                      />
                    <input type="submit" placeholder="Submit"/>
                </form>
            </div>
        </div>
    );
}

export default AddStudent;