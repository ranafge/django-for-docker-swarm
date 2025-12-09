import axios from "axios";

axios.defaults.withCredentials = true;

const axiosClient = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
  withCredentials: true,
});

export default axiosClient;
