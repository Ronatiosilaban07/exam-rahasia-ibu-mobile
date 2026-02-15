import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { Alert } from "react-native";

const api = axios.create({
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem("@token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    console.log('===== AXIOS REQUEST =====');
    console.log('URL      :', config.baseURL ? config.baseURL + config.url : config.url);
    console.log('METHOD   :', config.method);
    console.log('HEADERS  :', config.headers);
    console.log('DATA     :', config.data);
    console.log('=========================');
    return config;
  },
  (error) => {
    Alert.alert("Terjadi Kesalahan");
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    const status = error?.response?.status;

    setTimeout(() => {
      if (status === 405) {
        Alert.alert(
          "Login Gagal",
          "Domain tidak ditemukan atau endpoint salah."
        );
      } else if (!status) {
        Alert.alert("Kesalahan Jaringan", "Periksa koneksi internet Anda.");
      } else {
        console.log('error', error.response.data);
        Alert.alert("Terjadi Kesalahan", error.response.data.message  || `Kode: ${status}`);
      }
    }, 100);

    return Promise.reject(error);
  }
);

export default api;
