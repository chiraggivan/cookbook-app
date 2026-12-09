import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from "expo-router";

let onAuthExpired: ((message: string) => void) | null = null;

export const setAuthExpiredHandler = (handler: ((message: string) => void) | null) => {
  onAuthExpired = handler;
};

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
  (error) => {
    if (
      error.response?.status === 401 &&
      error.response?.data?.code === "authentication"
    ) {
      const message = error.response?.data?.message ?? "Your session has expired. Please sign in again.";
      onAuthExpired?.(message);
    }

    return Promise.reject(error);
  },
  
);

export default api;

// async (error) => {
//      // Check for 401 Unauthorized
//     if (error.response?.status === 401) {
//       // catching error from middleware(backend) wrt token verification
//       if (error.response?.data?.code === "authentication") {
//         await AsyncStorage.multiRemove(['token', 'user']);
//       // // remove token and user from context and AsyncStorage
//       //   await AsyncStorage.removeItem("token");
//       //   await AsyncStorage.removeItem("user");
//         // setToken(null);
//         // setUser(null);
//         router.replace({
//           pathname: "/(auth)/sign-in",
//           params: {
//             errMsg: error.response?.data?.message ?? "",
//           },
//         });
//       }
//     }

//     return Promise.reject(error);
//   },