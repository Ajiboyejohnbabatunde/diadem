import { io } from "socket.io-client";

export const API_BASE = "http://localhost:5000/api";
export const SOCKET_URL = "http://localhost:5000";

export const socket = io(SOCKET_URL, { autoConnect: false });

export function getAuthHeaders(isFormData = false) {
  const token = localStorage.getItem("diadem_token");
  const headers = {};
  if (token) headers.Authorization = `Bearer ${token}`;
  if (!isFormData) headers["Content-Type"] = "application/json";
  return headers;
}

export async function apiRequest(endpoint, options = {}) {
  const isFormData = options.body instanceof FormData;
  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: {
      ...getAuthHeaders(isFormData),
      ...(options.headers || {}),
    },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Request failed");
  return data;
}

