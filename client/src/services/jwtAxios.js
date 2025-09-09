import axios from "axios";
import { message } from "antd";
// ✅ Detect hostname → decide environment
// const hostname = window.location.hostname;
// let baseURL = null;
// if (hostname === "jc-actreg-dqms.com") {
//   baseURL = import.meta.env.VITE_API_URL_JC_SERVER;
// } else if (hostname === "jcb.techcmantix.in") {
//   baseURL = import.meta.env.VITE_API_URL_SERVER;
// } else if (
//   hostname === "localhost" ||
//   hostname === "127.0.0.1" ||
//   hostname.startsWith("192.168.")
// ) {
//   baseURL = import.meta.env.VITE_API_URL_LOCAL;
// }
// ✅ Create axios instance
const jwtAxios = axios.create({
  baseURL: 'http://localhost:4000/',
  headers: {
    "Content-Type": "application/json",
  },
});
// ✅ Logout helper
const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("persist:root");
  delete jwtAxios.defaults.headers.common["Authorization"];
  window.location.href = "/signin"; // redirect to login page
  message.warning("Session expired. Please login again!");
};
// ✅ Auto logout on 401
jwtAxios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      logout();
    }
    return Promise.reject(error);
  }
);

// ✅ Attach/remove token dynamically
export const setAuthToken = (token) => {
  if (token) {
    jwtAxios.defaults.headers.common["Authorization"] = "Bearer " + token;
    localStorage.setItem("token", token);
  } else {
    delete jwtAxios.defaults.headers.common["Authorization"];
    localStorage.removeItem("token");
    localStorage.removeItem("persist:root");
  }
};
export default jwtAxios;
