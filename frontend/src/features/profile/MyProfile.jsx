import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getMyProfileApi } from "../../api/user.api";
import Navbar from "../../components/Navbar";
import { showError } from "../../utils/toast";
import "./MyProfile.css";

export default function MyProfile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await getMyProfileApi();
        setUser(res.data.user);
      } catch{
        showError("Failed to load profile");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) {
    return (
      <>
        <Navbar />
        <p className="profile-loading">Loading profile...</p>
      </>
    );
  }

  if (!user) return null;

  return (
    <>
      <Navbar />

      <div className="profile-container">
        <img
          src={
            user.profileImage
              ? `${import.meta.env.VITE_API_BASE_URL}${user.profileImage}`
              : "https://via.placeholder.com/120"
          }
          alt="Profile"
          className="profile-image"
        />

        <h2 className="profile-name">{user.name}</h2>
        <p className="profile-email">{user.email}</p>

        <Link to="/profile/edit" className="profile-edit-btn">
          Edit Profile
        </Link>
      </div>
    </>
  );
}
