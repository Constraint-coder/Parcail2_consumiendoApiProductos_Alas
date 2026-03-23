import apiClient from "./apiClient";

export async function loginRequest(email, password) {

  const res = await apiClient.post("/auth/login", { email, password });
  return res;

};