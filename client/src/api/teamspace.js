import axios from "./axios";

export const fetchTeamspaces = async () => {
  try {
    const { data } = await axios.get(`/api/teamspace`);
    // const { teamspaces } = data;

    // console.log(data);
    return data;
  } catch (error) {
    console.error(error);
    throw new Error("Failed to fetch teamspaces");
  }
};

export const addMemberToTeamspace = async (teamspaceId, email) => {
  try {
    const { data } = await axios.post(
      `/api/teamspace/${teamspaceId}/add-member`,
      {
        email,
      }
    );
    return data;
  } catch (error) {
    console.error(error);
    throw new Error("Failed to add member to teamspace");
  }
};
export const createTeamspace = async (teamspaceName) => {
  try {
    const { data } = await axios.post(`/api/teamspace/`, {
      name: teamspaceName,
    });
    return data;
  } catch (error) {
    console.error(error);
    throw new Error("Failed to add member to teamspace");
  }
};
