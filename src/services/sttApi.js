import api from "./api";

export const transcribeAudio = async (formData) => {
  const response = await api.post("/stt/transcribe", formData);
  return response.data;
};
