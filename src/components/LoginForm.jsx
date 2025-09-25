import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";


const adminLoginStyle = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "30px"
};

const adminLoginHeaderStyle = {
    textAlign: "center",
    fontSize: "20px",
    color: "#028273",
    marginTop: "40px"
};

const adminLoginFormStyle = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "0"
};

const inputStyle = {
    width: "400px",
    height: "40px",
    padding: "0 10px",
    fontSize: "16px",
    borderRadius: "5px",
    border: "1px solid #028273",
    boxSizing: "border-box",
    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
    color: "#028273",
    marginTop: "30px",
    outline: "none",
    transition: "background 0.2s, color 0.2s"
};

// const inputFocusStyle = {
//     ...inputStyle,
//     backgroundColor: "#028273",
//     color: "white",
//     border: "none"
// };

const buttonStyle = {
    width: "400px",
    height: "40px",
    backgroundColor: "#028273",
    color: "white",
    border: "none",
    borderRadius: "5px",
    fontSize: "18px",
    cursor: "pointer",
    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
    marginTop: "30px"
};

function LoginForm(props){
    const { theme } = useTheme();  // get current theme
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [focus, setFocus] = useState({ username: false, password: false });
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch(
                `http://localhost:3001/${props.userType}?username=${username}&password=${password}`
            );
            const data = await res.json();
            if (data.length > 0) {
                navigate(props.redirectPath);
            } else {
                setError("Invalid username or password ❌");
            }
        } catch (err) {
            setError("⚠️ Error connecting to server");
        }
    };

    const containerStyle = {
        ...adminLoginStyle,
        color: theme.text,
        backgroundColor: theme.background === "#fff" ? "#fff" : "#000", // page bg
        minHeight: "100vh",
        paddingTop: "50px"
    };

    const headerStyle = {
        ...adminLoginHeaderStyle,
        color: theme.text
    };

    const inputDynamicStyle = (isFocused) => ({
        ...inputStyle,
        border: `1px solid ${theme.text}`,
        backgroundColor: isFocused ? "#028273" : theme.background === "#fff" ? "#fff" : "#1e1e1e",
        color: isFocused ? "#fff" : theme.text
    });

    const buttonDynamicStyle = {
        ...buttonStyle,
        backgroundColor: "#028273",
        color: "#fff"
    };

    return(
        <div style={containerStyle}>
            <div style={headerStyle}>
                <h2>{props.pagehead} Login Page</h2>
            </div>
            <div style={adminLoginFormStyle}>
                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                        style={inputDynamicStyle(focus.username)}
                        onFocus={() => setFocus(f => ({ ...f, username: true }))}
                        onBlur={() => setFocus(f => ({ ...f, username: false }))}
                    /><br />
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        style={inputDynamicStyle(focus.password)}
                        onFocus={() => setFocus(f => ({ ...f, password: true }))}
                        onBlur={() => setFocus(f => ({ ...f, password: false }))}
                    /><br />
                    <button type="submit" style={buttonDynamicStyle}>Login</button>
                </form>
                {error && <p style={{ color: "red" }}>{error}</p>}
            </div>
        </div>
    );
}



export default LoginForm;