import { useParams } from "react-router-dom";
import { useEffect } from "react";
import { verifyEmailApi } from "../api/auth.api";
import "./VerifyEmail.css";

export default function VerifyEmail() {
  const { token } = useParams();

  useEffect(() => {
    verifyEmailApi(token);
  }, [token]);

  return (
    <div className="verify-container">
      <h2 className="verify-title">Email Verified 🎉</h2>
      <p className="verify-text">
        Your email has been successfully verified.
        You can now log in to your account.
      </p>
    </div>
  );
}
