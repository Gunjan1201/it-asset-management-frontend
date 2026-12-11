import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "https://it-asset-management-api-zxv9.onrender.com",
  headers: { "Content-Type": "application/json" }
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("itam_access_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("itam_access_token");
      if (window.location.pathname !== "/login") window.location.assign("/login");
    }
    return Promise.reject(error);
  }
);

export function getErrorMessage(error, fallback = "The request could not be completed.") {
  const detail = error.response?.data?.detail;
  if (Array.isArray(detail)) return detail.map((item) => item.msg).join("; ");
  if (typeof detail === "string") return detail;
  return error.response?.data?.error?.message || fallback;
}

export async function loginRequest(email, password) {
  const body = new URLSearchParams();
  body.append("username", email);
  body.append("password", password);
  const response = await api.post("/api/v1/users/login", body, {
    headers: { "Content-Type": "application/x-www-form-urlencoded" }
  });
  return response.data;
}

export async function registerUser(payload) {
  const response = await api.post("/api/v1/users/register", payload);
  return response.data;
}

export async function getAssets(params = {}) { return (await api.get("/api/v1/assets/", { params })).data; }
export async function getAsset(assetId) { return (await api.get(`/api/v1/assets/${assetId}`)).data; }
export async function createAsset(payload) { return (await api.post("/api/v1/assets/", payload)).data; }
export async function updateAsset(assetId, payload) { return (await api.put(`/api/v1/assets/${assetId}`, payload)).data; }
export async function deleteAsset(assetId) { return api.delete(`/api/v1/assets/${assetId}`); }

export async function getEmployees(params = {}) { return (await api.get("/api/v1/employees/", { params })).data; }
export async function getEmployee(employeeId) { return (await api.get(`/api/v1/employees/${employeeId}`)).data; }
export async function createEmployee(payload) { return (await api.post("/api/v1/employees/", payload)).data; }
export async function updateEmployee(employeeId, payload) { return (await api.patch(`/api/v1/employees/${employeeId}`, payload)).data; }

export async function getAssignments(params = {}) { return (await api.get("/api/v1/assignments/", { params })).data; }
export async function createAssignment(payload) { return (await api.post("/api/v1/assignments/", payload)).data; }
export async function returnAssignment(assignmentId) { return (await api.post(`/api/v1/assignments/${assignmentId}/return`)).data; }

export async function getExternalUser(userId) { return (await api.get(`/api/v1/external/users/${userId}`)).data; }
export async function getHealth() { return (await api.get("/health")).data; }

export default api;
