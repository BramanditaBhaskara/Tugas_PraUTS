import axios from "axios"; 

// const token = localStorage.getItem("token");
const token = "7|nsCPYveCr1pMg8H97KqnmRHjr1AtbsFJKV4MTJvke7fb85a6";

const apiClient = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
    Authorization: 'Bearer ' + token,
  },
});

export default apiClient;
