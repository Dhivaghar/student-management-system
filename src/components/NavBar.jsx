import logo from '../logo.svg';
import { useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { FaMoon, FaSun } from "react-icons/fa";

function NavBar() {
    const navigate = useNavigate();
    const { theme, toggleTheme } = useTheme();

    const navBarStyle = {
        color: theme.text,
        backgroundColor: theme.background === "#fff" ? "#fff" : "#028273", // navbar bg: white in light, green in dark
        height: "80px",
        width: "100%",
        padding: "0 20px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        borderBottom: `1px solid ${theme.text}`,
        transition: "all 0.3s ease"
    };

    const navImgStyle = {
        width: "50px",
        height: "50px",
        borderRadius: "50%",
        backgroundColor: "#fff", // logo background stays white
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        cursor: "pointer"
    };

    const navImgImgStyle = {
        width: "100%",
        height: "100%",
        objectFit: "cover"
    };

    return (
        <div style={navBarStyle}>
            <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
                <div style={navImgStyle}>
                    <img
                        src={logo}
                        alt=""
                        style={navImgImgStyle}
                        onClick={() => navigate("/")}
                    />
                </div>
                <div className="nav-heading">
                    <h1 style={{ color: theme.text }}>Student Management System</h1>
                </div>
            </div>

            <div style={{ cursor: "pointer", fontSize: "24px", color: theme.text }} onClick={toggleTheme}>
                {theme.background === "#fff" ? <FaMoon /> : <FaSun />}
            </div>
        </div>
    );
}

export default NavBar;
