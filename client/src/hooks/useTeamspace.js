import { useQuery } from "@tanstack/react-query";
// import axios from "../api/axios";
import { fetchTeamspaces } from "../api/teamspace";

export const useTeamspace = () => {
  return useQuery({
    queryKey: ["teamspaces"],
    queryFn: fetchTeamspaces,
  });
};
