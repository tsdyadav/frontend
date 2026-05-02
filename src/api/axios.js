import axios from "axios";

const api = axios.create({
  baseURL: "https://backend-production-b80d.up.railway.app", // 🔥 backend URL
  withCredentials: true, // 🔥 important for cookies (auth)
});

// 🔹 OPTIONAL: RESPONSE INTERCEPTOR (for auto error handling)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.log("API Error:", error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default api;