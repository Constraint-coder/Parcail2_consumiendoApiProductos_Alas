import axios from "axios";

const apiClient = axios.create({
  baseURL: "http://localhost:3000",
  headers: {
    "Content-Type": "application/json"
  }
});

// interceptor de request
apiClient.interceptors.request.use((config) => {

const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;


  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;

});

// interceptor de response
apiClient.interceptors.response.use(

  (response) => response,

  (error) => {

    if (error.response?.status === 401) {

      localStorage.removeItem("token");
      localStorage.removeItem("user");

      window.location.href = "/";
    }

    return Promise.reject(error);

  }

);

export default apiClient;