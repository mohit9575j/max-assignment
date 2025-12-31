import { useForm } from "react-hook-form";
import api from "../api/axios";
import { showSuccess, showError, showWarning } from "../utils/toast";
import { useState } from "react";
import "./ForgotPassword.css";

export default function ForgotPassword() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const [loading, setLoading] = useState(false);

  const onSubmit = async (data) => {
    if (!data.email) {
      showWarning("Email is required");
      return;
    }

    setLoading(true);

    try {
      await api.post("/api/auth/forgot-password", data);

      showSuccess(
        "Password reset link has been sent to your email"
      );
    } catch (error) {
      const msg =
        error?.response?.data?.message ||
        "Something went wrong. Please try again";

      showError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="forgot-container">
      <h2 className="forgot-title">Forgot Password</h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          type="email"
          placeholder="Enter your email"
          className="forgot-input"
          {...register("email", {
            required: "Email is required",
          })}
        />

        {errors.email && (
          <p className="error-text">
            {errors.email.message}
          </p>
        )}

        <button
          type="submit"
          className="forgot-btn"
          disabled={loading}
        >
          {loading ? "Sending..." : "Send Reset Link"}
        </button>
      </form>
    </div>
  );
}
