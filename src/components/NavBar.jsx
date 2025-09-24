import logo from '../logo.svg'
import { useNavigate } from "react-router-dom";

const navBarStyle = {
  color: "#028273",
  height: "80px",
  width: "100%",
  padding: "0 20px",
  display: "flex",
  alignItems: "center",
  gap: "20px",
  borderBottom: "1px solid #028273"
};

const navImgStyle = {
  width: "50px",
  height: "50px",
  borderRadius: "50%",
  backgroundColor: "white",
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

function NavBar(){
    const navigate = useNavigate();
    return(
        <div style={navBarStyle}>
            <div style={navImgStyle}>
                <img
                  src={logo}
                  alt=""
                  style={navImgImgStyle}
                  onClick={() => navigate("/")}
                />
            </div>
            <div className="nav-heading">
                <h1>Student Management System</h1>
            </div>
        </div>
    );
}

export default NavBar;