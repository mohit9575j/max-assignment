import { useParams, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import api from "../api/axios";
import { useState } from "react";
import {
  showSuccess,
  showError,
  showWarning,
} from "../utils/toast";
import "./ResetPassword.css";

export default function ResetPassword() {
  const { token } = useParams();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const [loading, setLoading] = useState(false);

  const onSubmit = async (data) => {
    if (!data.password || !data.confirmPassword) {
      showWarning("All fields are required");
      return;
    }

    if (data.password !== data.confirmPassword) {
      showWarning("Passwords do not match");
      return;
    }

    setLoading(true);

    try {
      await api.post("/api/auth/reset-password", {
        token,
        password: data.password,
      });

      showSuccess("Password reset successful. Please login.");

       navigate("/login");
    } catch (error) {
      const msg =
        error?.response?.data?.message ||
        "Reset password failed. Try again";

      showError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="reset-container">
      <h2 className="reset-title">Reset Password</h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          type="password"
          placeholder="New Password"
          className="reset-input"
          {...register("password", {
            required: "Password is required",
            minLength: {
              value: 6,
              message: "Password must be at least 6 characters",
            },
          })}
        />

        {errors.password && (
          <p className="error-text">
            {errors.password.message}
          </p>
        )}

        <input
          type="password"
          placeholder="Confirm Password"
          className="reset-input"
          {...register("confirmPassword", {
            required: "Confirm your password",
            validate: (value) =>
              value === watch("password") ||
              "Passwords do not match",
          })}
        />

        {errors.confirmPassword && (
          <p className="error-text">
            {errors.confirmPassword.message}
          </p>
        )}

        <button
          type="submit"
          className="reset-btn"
          disabled={loading}
        >
          {loading ? "Resetting..." : "Reset Password"}
        </button>
      </form>
    </div>
  );
}
