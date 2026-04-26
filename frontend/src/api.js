import axios from "axios";

const BASE_URL = "http://127.0.0.1:8080";

const api = axios.create({
  baseURL: BASE_URL,
});

export const getUploadUrl = async () => {
  const res = await api.get("/user/api/v1/upload", {
    params: { userId: 1 },
  });
  return res.data;
};