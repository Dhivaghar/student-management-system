import { RiAdminFill } from "react-icons/ri";
import { PiStudentFill } from "react-icons/pi";
import { HiOutlineUserGroup } from "react-icons/hi";
import { useNavigate } from "react-router-dom";
import React, { useState } from "react";

const pageHeaderStyle = {
    textAlign: "center",
    fontSize: "36px",
    color: "#028273",
    marginTop: "40px"
};

const cardsStyle = {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "150px",
    marginTop: "6%"
};

const cardStyle = {
    color: "#028273",
    width: "350px",
    height: "350px",
    border: "solid 1px #028273",
    borderRadius: "10px",
    boxShadow: "10px 10px 20px rgba(0, 0, 0, 0.1)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    cursor: "pointer",
    transition: "transform 0.3s ease, background-color 0.3s, color 0.3s"
};

const cardHoverStyle = {
    ...cardStyle,
    backgroundColor: "#028273",
    color: "white",
    transform: "scale(1.05)"
};

const cardIconStyle = {
    fontSize: "120px",
    marginTop: "0%"
};

const cardContentStyle = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    gap: "30px"
};

const cardTitleStyle = {
    fontSize: "24px",
    fontWeight: "bold",
    marginTop: "10px"
};

const cardDescStyle = {
    fontSize: "18px",
    fontWeight: "bold",
    width: "250px"
};



function Home() {
    const navigate = useNavigate();
    const [hovered, setHovered] = useState(null);

    const cards = [
        {
            id: 1,
            title: "Admin",
            description: "Manage students, courses, and faculty.",
            icon: <RiAdminFill />,
            path: "/admin"
        },
        {
            id: 2,
            title: "Student",
            description: "View courses, grades, and personal information.",
            icon: <PiStudentFill />,
            path: "/student"
        },
        {
            id: 3,
            title: "Staff",
            description: "Manage courses and view student progress.",
            icon: <HiOutlineUserGroup />,
            path: "/staff"
        }
    ];

    return (
        <>
            <h2 style={pageHeaderStyle}>Welcome to Student Management System</h2>
            <div style={cardsStyle}>
                {cards.map((card) => (
                    <div
                        key={card.id}
                        style={hovered === card.id ? cardHoverStyle : cardStyle}
                        onClick={() => navigate(card.path)}
                        onMouseEnter={() => setHovered(card.id)}
                        onMouseLeave={() => setHovered(null)}
                    >
                        <div style={cardIconStyle}>{card.icon}</div>
                        <div style={cardContentStyle}>
                            <div style={cardTitleStyle}>{card.title}</div>
                            <div style={cardDescStyle}>{card.description}</div>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}

export default Home;