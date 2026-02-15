import api from "./api";

export const APP_VERSION = "1.0.0 (4)";
let domain = 'https://exam-rahasia-ibu-be.onrender.com/api'


export const postLogin = async (payload: FormData) => {
  const fullUrl = `${domain}/auth/login`;
  return api.post(fullUrl, payload);
};

export const postRegister = async (payload: FormData) => {
  const fullUrl = `${domain}/auth/register`;
  return api.post(fullUrl, payload);
};