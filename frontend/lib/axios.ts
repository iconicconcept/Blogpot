import axios from "axios";

const axiosInstance = axios.create({
  baseURL:
    process.env.NODE_ENV === "development" ? "http://localhost:6000/api" : "/",
  withCredentials: true, //allows to send cookies to the server
});

export default axiosInstance;
