import axios from "axios";
import Cookies from "js-cookie";
export const getBaseUrl = () => {
  //if (isLocalNetwork()) return import.meta.env.VITE_API_LOCAL_URL
  return import.meta.env.VITE_API_URL
}

const API_URL = getBaseUrl()
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});
api.interceptors.request.use((config) => {
  const token = Cookies.get("token")
  if (token) config.headers.Authorization = token
  return config
})
export default api
