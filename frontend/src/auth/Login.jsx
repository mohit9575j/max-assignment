import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginApi } from "../api/auth.api";
import { saveTokens } from "../utils/storage";
import useAuthStore from "../store/auth.store";
import {
  showSuccess,
  showError,
  showWarning,
} from "../utils/toast";

import "./Login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);

  const handleLogin = async () => {
     
    if (!email || !password) {
      showWarning("Email and password are required");
      return;
    }

    setLoading(true);

    try {
      const res = await loginApi({ email, password });

       
      saveTokens(res.data.accessToken, res.data.refreshToken);

      
      login(res.data.user);

      showSuccess("Login successful");

       navigate("/dashboard/users");
    } catch (error) {
      const msg =
        error?.response?.data?.message ||
        "Login failed. Please try again";

      showError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <h2 className="login-title">Login</h2>

      <input
        type="email"
        placeholder="Email"
        className="login-input"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        className="login-input"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        type="button"
        className="login-btn"
        onClick={handleLogin}
        disabled={loading}
      >
        {loading ? "Logging in..." : "Login"}
      </button>

       <span
        className="google-login-text"
        onClick={() => {
          window.location.href =
            import.meta.env.VITE_API_BASE_URL +
            "/api/auth/google";
        }}
      >
        Login with Google
      </span>

      <div className="login-links">
        <Link to="/forgot-password">Forgot password?</Link>
        <span>
          Don’t have an account?{" "}
          <Link to="/register">Register</Link>
        </span>
      </div>
    </div>
  );
}
