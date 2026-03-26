import axios from "axios";

const API = axios.create({
  // baseURL: "http://localhost:5000",
  baseURL: process.env.NEXT_PUBLIC_BACKEND_URL,
  withCredentials: true,
});

export default API;
