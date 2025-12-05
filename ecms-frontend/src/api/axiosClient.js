import axios from "axios";

const axiosClient = axios.create({
  baseURL: "http://localhost:5000/api"
});

// ajoute le token si présent
axiosClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("ecms_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default axiosClient;
