import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { saveTokens } from "../utils/storage";
import useAuthStore from "../store/auth.store";
import api from "../api/axios";

export default function OAuthSuccess() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);

  useEffect(() => {
    const accessToken = params.get("accessToken");
    const refreshToken = params.get("refreshToken");

    if (!accessToken || !refreshToken) {
      navigate("/login");
      return;
    }

     saveTokens(accessToken, refreshToken);

     api
      .get("/api/users/me")
      .then((res) => {
        login(res.data.user);
        navigate("/dashboard/users");
      })
      .catch(() => {
        navigate("/login");
      });
  }, []);

  return <p>Logging in with Google...</p>;
}
