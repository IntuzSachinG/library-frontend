import API from "@/utils/api";

// export const getUsers = () => API.get("/users/admin/check-user-related-info");

export const getUsers = (params: any) =>
  API.get("/users/admin/check-user-related-info", { params });

export const getUserWithBooks = (id: string) => API.get(`/users/${id}`);

export const getOwnProfile = (id: string) =>
  API.get(`/users/check-own-user-detail/${id}`);

export const updateUser = (id: string, data: any) =>
  API.put(`/users/admin-update-user-details/${id}`, data);

export const updateUserStatus = (id: string, status: string) =>
  API.patch(`/users/admin-user-status-update/${id}/status`, { status });

export const deleteUser = (id: string) =>
  API.delete(`/users/admin/delete-user/${id}`);
