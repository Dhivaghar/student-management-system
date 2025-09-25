import { MdAddBox } from "react-icons/md";
import { RiAdminFill } from "react-icons/ri";
import { PiStudentFill } from "react-icons/pi";
import { useNavigate } from "react-router-dom";
import React, { useState, useEffect } from "react";
import { useTheme } from "../context/ThemeContext"; // optional theme
// import '../styles/Admin.css'; // optional if you still use CSS

function Admin() {
    const navigate = useNavigate();
    const { theme } = useTheme();
    const [hovered, setHovered] = useState(null);

    // optional: set body background based on theme
    useEffect(() => {
        document.body.style.backgroundColor = theme?.background || "#fff";
        document.body.style.color = theme?.text || "#028273";
    }, [theme]);

    const sections = ["Student Actions", "Course Actions", "Staff Actions"];

    const adminPageCards = [
        { id: 1, section: "Student Actions", title: "Add Student", icon1: <MdAddBox />, icon2: <PiStudentFill />, path: "/add-student" },
        { id: 2, section: "Student Actions", title: "Delete Students", icon1: <RiAdminFill />, icon2: <PiStudentFill />, path: "/admin" },
        { id: 3, section: "Student Actions", title: "View Students", icon1: <RiAdminFill />, icon2: <PiStudentFill />, path: "/admin" },
        { id: 4, section: "Student Actions", title: "Update Students", icon1: <RiAdminFill />, icon2: <PiStudentFill />, path: "/admin" },
        { id: 5, section: "Student Actions", title: "Search Students", icon1: <RiAdminFill />, icon2: <PiStudentFill />, path: "/admin" },
        { id: 6, section: "Course Actions", title: "Add Courses", icon1: <RiAdminFill />, icon2: <PiStudentFill />, path: "/admin" },
        { id: 7, section: "Course Actions", title: "Delete Courses", icon1: <RiAdminFill />, icon2: <PiStudentFill />, path: "/admin" },
        { id: 8, section: "Course Actions", title: "View Courses", icon1: <RiAdminFill />, icon2: <PiStudentFill />, path: "/admin" },
        { id: 9, section: "Course Actions", title: "Search Courses", icon1: <RiAdminFill />, icon2: <PiStudentFill />, path: "/admin" },
        { id: 10, section: "Course Actions", title: "Update Courses", icon1: <RiAdminFill />, icon2: <PiStudentFill />, path: "/admin" },
        { id: 11, section: "Staff Actions", title: "Add Staff", icon1: <RiAdminFill />, icon2: <PiStudentFill />, path: "/admin" },
        { id: 12, section: "Staff Actions", title: "Delete Staff", icon1: <RiAdminFill />, icon2: <PiStudentFill />, path: "/admin" },
        { id: 13, section: "Staff Actions", title: "View Staff", icon1: <RiAdminFill />, icon2: <PiStudentFill />, path: "/admin" },
        { id: 14, section: "Staff Actions", title: "Search Staff", icon1: <RiAdminFill />, icon2: <PiStudentFill />, path: "/admin" },
        { id: 15, section: "Staff Actions", title: "Update Staff", icon1: <RiAdminFill />, icon2: <PiStudentFill />, path: "/admin" },
    ];

    // common card styles
    const cardBaseStyle = {
        color: theme?.text || "#028273",
        backgroundColor: theme?.background === "#000" ? "#028273" : "#fff",
        width: "250px",
        height: "200px",
        border: `1px solid ${theme?.text || "#028273"}`,
        borderRadius: "10px",
        boxShadow: "5px 5px 15px rgba(0,0,0,0.2)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        cursor: "pointer",
        transition: "all 0.3s ease",
        gap: "15px",
        padding: "10px"
    };

    const cardHoverStyle = {
        ...cardBaseStyle,
        backgroundColor: theme.accent, // invert colors on hover
        color: theme.background === "#000" ? "#028273" : "#fff",
        transform: "scale(1.05)"
    };

    const cardIconStyle = { fontSize: "50px" };
    const cardTitleStyle = { fontSize: "18px", fontWeight: "bold" };

    return (
        <>
            {sections.map(section => (
                <div key={section} style={{ borderBottom: "1px solid #028273", paddingBottom: "40px", marginTop: "20px" }}>
                    <h2 style={{ textAlign: "center", fontSize: "25px", color: "#028273", marginTop: "10px" }}>{section}</h2>
                    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "30px", marginTop: "20px" }}>
                        {adminPageCards
                            .filter(card => card.section === section)
                            .map(card => (
                                <div
                                    key={card.id}
                                    style={hovered === card.id ? cardHoverStyle : cardBaseStyle}
                                    onClick={() => navigate(card.path)}
                                    onMouseEnter={() => setHovered(card.id)}
                                    onMouseLeave={() => setHovered(null)}
                                >
                                    <div style={cardIconStyle}>
                                        {card.icon1}
                                        {card.icon2}
                                    </div>
                                    <div style={cardTitleStyle}>{card.title}</div>
                                </div>
                            ))}
                    </div>
                </div>
            ))}
        </>
    );
}

export default Admin;
