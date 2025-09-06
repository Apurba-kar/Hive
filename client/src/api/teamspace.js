import axios from "./axios";

export const fetchTeamspaces = async () => {
  try {
    const { data } = await axios.get(`/api/teamspace`);
    // const { teamspaces } = data;

    console.log(data);
    return data.myTeamspaces;
  } catch (error) {
    console.error(error);
    throw new Error("Failed to fetch teamspaces");
  }
};
