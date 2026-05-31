

import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav>
      <p>
        {user?.username} ({user?.role})
      </p>

      <Link to="/dashboard">Dashboard</Link> |{" "}
      <Link to="/profile">Profile</Link>

      {user?.role === "Admin" && (
        <>
          {" "}
          | <Link to="/settings">Settings</Link>
        </>
      )}

      <button onClick={handleLogout}>Logout</button>
    </nav>
  );
}

export default Navbar;