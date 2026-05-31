import Navbar from "../components/navbar";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <>
      <Navbar />

      <h1>Dashboard</h1>

      {user?.role === "Admin" && (
        <div>
          <h2>Admin Controls</h2>
          <p>Manage users and system settings.</p>
        </div>
      )}

      {user?.role === "Editor" && (
        <div>
          <h2>Editor Panel</h2>
          <p>Create and edit content.</p>
        </div>
      )}

      {user?.role === "Viewer" && (
        <div>
          <h2>Reports</h2>
          <p>Read-only access.</p>
        </div>
      )}
    </>
  );
};

export default Dashboard;