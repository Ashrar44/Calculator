import axios from "axios";

// CHANGE to your PC IP
const BASE_URL = "http://192.168.1.16:8080";

export const loginApi = (username: string, password: string) => {
  return axios.post(`${BASE_URL}/auth/login`, {
    username,
    password,
  }
);
};

export const registerApi = (username: string, password: string) => {
  return axios.post(`${BASE_URL}/auth/signup`, {
    username,
    password,
  });
};
