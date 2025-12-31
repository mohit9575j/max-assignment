import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { updateMyProfileApi } from "../../api/user.api";
import Navbar from "../../components/Navbar";
import {
  showSuccess,
  showError,
  showWarning,
} from "../../utils/toast";
import "./EditProfile.css";

export default function EditProfile() {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();

  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data) => {
    if (!data.name) {
      showWarning("Name is required");
      return;
    }

    const fd = new FormData();
    fd.append("name", data.name);

    if (data.profileImage && data.profileImage[0]) {
      fd.append("profileImage", data.profileImage[0]);
    }

    setLoading(true);

    try {
      await updateMyProfileApi(fd);

      showSuccess("Profile updated successfully");

       navigate("/profile");
    } catch (error) {
      const msg =
        error?.response?.data?.message ||
        "Profile update failed";

      showError(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setPreview(URL.createObjectURL(file));
  };

  return (
    <>
      <Navbar />

      <div className="edit-profile-container">
        <h2 className="edit-profile-title">
          Edit Profile
        </h2>

        <form onSubmit={handleSubmit(onSubmit)}>
          <input
            placeholder="Name"
            className="edit-profile-input"
            {...register("name")}
          />

          <input
            type="file"
            accept="image/*"
            className="edit-profile-file"
            {...register("profileImage")}
            onChange={handleImageChange}
          />

          {preview && (
            <img
              src={preview}
              alt="Preview"
              className="edit-profile-preview"
            />
          )}

          <button
            type="submit"
            className="edit-profile-btn"
            disabled={loading}
          >
            {loading ? "Updating..." : "Update Profile"}
          </button>
        </form>
      </div>
    </>
  );
}
