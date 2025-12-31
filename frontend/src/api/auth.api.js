import api from "./axios";

export const registerApi = (formData) =>
  api.post("/api/auth/register", formData);

export const loginApi = (data) =>
  api.post("/api/auth/login", data);

export const verifyEmailApi = (token) =>
  api.get(`/api/auth/verify-email/${token}`);
