import axios from "axios";

const axiosInstance = axios.create({
    // local instance of amazon-api backend
    baseURL: "http://localhost:5000", // your amazon-api backend URL
    
    // Depoloyed version of amazon server on render.com
    // baseURL: "https://react-amazon-clone-0jpc.onrender.com/",
});

export { axiosInstance };
