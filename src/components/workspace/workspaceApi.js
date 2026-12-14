import axios from "axios";

const api = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL}/workspace`,
});

export const generateMindMap = (payload) =>
  api.post("/generate-mindmap", payload);
