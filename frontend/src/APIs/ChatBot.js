import axios from "axios";

const BASE_URL = import.meta.env.VITE_BASE_URL;

export const sentMessageByUser = async (message) => {
  const resp = await axios.post(`${BASE_URL}/api/chatbot`, {
    message: message,
  });
  return resp.data;
};
