import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavBar from './components/NavBar';
import Home from './components/Home';
import LoginForm from './components/LoginForm';
import Admin from './components/Admin';
import AddStudent from './components/AddStudent';

function App() {
  return (
    <Router>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin" element={<LoginForm pagehead="Admin" userType="admin" redirectPath="/admin-actions" />} />
        <Route path="/staff" element={<LoginForm pagehead="Staff" />} />
        <Route path="/student" element={<LoginForm pagehead="Student" />} />
        <Route path="/admin-actions" element={<Admin />} />
        <Route path="/add-student" element={<AddStudent />} />
      </Routes>
    </Router>
  );
}

export default App;
