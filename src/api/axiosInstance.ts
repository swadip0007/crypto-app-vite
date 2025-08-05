import axios from "axios";
import { baseURL } from "./endpoints";

export const axiosInstance = axios.create({
  baseURL: baseURL,
});
export default axiosInstance