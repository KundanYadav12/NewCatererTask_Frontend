import axios from "axios";

export default axios.create({
//   baseURL: "http://localhost:5000/api",  // for Local use
  baseURL: "https://newcaterertask-backend.onrender.com/api", // for deployment backend URL
});