import axios from "axios";

const baseURL = process.env.REACT_APP_API_URL || "http://localhost:8080/api/v1";

const instance = axios.create({ baseURL });
instance.defaults.headers.common["Content-Type"] = "application/json";

export default instance;
