import axios from "axios"
import { auth } from "./firebase"

const apiUrl = import.meta.env.VITE_API_URL;

const api = axios.create({
  baseURL: apiUrl,
  headers: {
    "Content-Type": "application/json"
  }
})

api.interceptors.request.use(async (config) => {

  await auth.authStateReady();

  const user = auth.currentUser

  if (user) {

    const token = await user.getIdToken()

    config.headers.Authorization = `Bearer ${token}`

  }

  return config

})

export default api