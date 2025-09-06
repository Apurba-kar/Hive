import axios from "./axios";

// const BACKEDND_URL = import.meta.env.VITE_BACKEND_URL;
export const fetchMessages = async (text) => {
  try {
    const { data } = await axios.get(
      `/api/chat`,
      { query: text },
      { withCredentials: true }
    );
    console.log(data);

    const { chat } = data;
    console.log(chat.messages);

    return chat.messages;
  } catch (error) {
    console.error(error);
    throw new Error("Failed to send query");
  }
};

export const postMessage = async (text, teamspaceId, tool) => {
  try {
    console.log(tool);

    const { data } = await axios.post(
      `/api/chat/message`,
      { query: text, teamspaceId, tool },
      { withCredentials: true }
    );
    // const { message } = data;
    console.log(data);

    return true;
  } catch (error) {
    console.error(error);
    throw new Error("Failed to send query");
  }
};
