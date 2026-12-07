import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from "expo-router";

const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL,
});

// Request interceptor
api.interceptors.request.use(
  async (request) => {
    const token = await AsyncStorage.getItem('token');

    if (token) {
      request.headers.Authorization = `Bearer ${token}`;
    }

    return request;
  },
  (error) => Promise.reject(error),
);

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  async (error) => {
     // Check for 401 Unauthorized
    if (error.response?.status === 401) {
      // catching error from middleware(backend) wrt token verification
      await AsyncStorage.multiRemove(['token', 'user']);

      // Let the authentication context handle navigation.
      console.log("ABOUT TO NAVIGATE TO LOGIN");
        router.replace({
          pathname: "/authNhome/login",
          params: {
            errMsg: error.response?.data?.message ?? "",
          },
        });
        console.log("NAVIGATION CALLED");

    }

    return Promise.reject(error);
  },
);

export default api;