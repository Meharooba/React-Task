import { useContext } from "react";
import { AuthContext } from "../AuthContext";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const { setIsLoggedIn } = useContext(AuthContext);
  const navigate = useNavigate();

  function handleLogout() {
    setIsLoggedIn(false);
    navigate("/login");
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        <div className="dashboard-icon">✓</div>

        <h1>Dashboard</h1>
        <p>Welcome! You are logged in.</p>

        <button onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );
}

export default Dashboard;