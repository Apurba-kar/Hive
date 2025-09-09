import { useQuery } from "react-query";
import axios from "../api/axios";

export const useAuth = () => {
  return useQuery({
    queryKey: "auth",
    queryFn: () => axios.get("/api/auth/me"),
  });
};
