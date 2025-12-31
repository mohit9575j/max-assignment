import api from "./axios";

export const getMyProfileApi = () =>
  api.get("/api/users/me");

export const updateMyProfileApi = (formData) =>
  api.put("/api/users/me", formData);

 
export const getUsersApi = (page, limit, search) =>
  api.get(
    `/api/users?page=${page}&limit=${limit}&search=${search}`
  );

export const deleteUserApi = (id) =>
  api.delete(`/api/users/admin/${id}`);
