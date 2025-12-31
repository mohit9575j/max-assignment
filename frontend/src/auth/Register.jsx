import { useState } from "react";
import { Link } from "react-router-dom";
import { registerApi } from "../api/auth.api";
import {
  showSuccess,
  showError,
  showWarning,
} from "../utils/toast";
import "./Register.css";

export default function Register() {
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    profileImage: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "profileImage") {
      const file = files[0];
      if (!file) return;

      setForm({ ...form, profileImage: file });
      setPreview(URL.createObjectURL(file));
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password) {
      showWarning("All fields are required");
      return;
    }

    setLoading(true);

    try {
      const fd = new FormData();
      Object.keys(form).forEach((key) =>
        fd.append(key, form[key])
      );

      await registerApi(fd);

      showSuccess(
        "Registration successful. Please check your email to verify your account."
      );

      setForm({
        name: "",
        email: "",
        password: "",
        profileImage: null,
      });
      setPreview(null);
    } catch (error) {
      const msg =
        error?.response?.data?.message ||
        "Registration failed. Try again";

      showError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-container">
      <h2 className="register-title">Create Account</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Full Name"
          className="register-input"
          value={form.name}
          onChange={handleChange}
        />

        <input
          name="email"
          type="email"
          placeholder="Email"
          className="register-input"
          value={form.email}
          onChange={handleChange}
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          className="register-input"
          value={form.password}
          onChange={handleChange}
        />

        <input
          name="profileImage"
          type="file"
          accept="image/*"
          className="register-file"
          onChange={handleChange}
        />

        {preview && (
          <img
            src={preview}
            alt="Preview"
            className="register-preview"
          />
        )}

        <button
          type="submit"
          className="register-btn"
          disabled={loading}
        >
          {loading ? "Registering..." : "Register"}
        </button>
      </form>

       <div className="register-extra">
        <div className="divider">OR</div>

        <a
          href={`${import.meta.env.VITE_API_BASE_URL}/api/auth/google`}
          className="google-btn"
        >
          Continue with Google
        </a>

        <p className="login-link">
          Already have an account?{" "}
          <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}
