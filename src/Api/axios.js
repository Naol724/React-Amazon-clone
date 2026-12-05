import axios from "axios";

const baseURL =
  import.meta.env.VITE_API_URL?.replace(/\/$/, "") ||
  "https://react-amazon-backend-project.onrender.com";

const axiosInstance = axios.create({
  baseURL,
  timeout: 60000, // Render free tier can be slow to wake
  headers: {
    "Content-Type": "application/json",
  },
});

export { axiosInstance };
