import axios from "axios";
const BACKEDND_URL = import.meta.env.VITE_BACKEND_URL;
export const sendQuery = async (text) => {
  try {
    const { data } = await axios.post(
      `${BACKEDND_URL}/api/input`,
      { query: text },
      { withCredentials: true }
    );
    const { message } = data;
    return message;
  } catch (error) {
    console.error(error);
    throw new Error("Failed to send query");
  }
};
