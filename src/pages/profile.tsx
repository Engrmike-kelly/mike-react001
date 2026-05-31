import Navbar from "../components/navbar";
import { useAuth } from "../context/AuthContext";

const Profile = () => {
  const { user } = useAuth();

  return (
    <>
      <Navbar />

      <h1>Profile</h1>

      <p>Name: {user?.username}</p>
      <p>Role: {user?.role}</p>
    </>
  );
};

export default Profile;