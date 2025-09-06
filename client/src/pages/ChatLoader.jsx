import { useNavigate } from "react-router-dom";
// import { useTeamspace } from "../hooks/useTeamspace";
import { useQuery } from "@tanstack/react-query";
import { fetchTeamspaces } from "../api/teamspace";
import HexagonPulseLoader from "../components/HexagonalLoader";

function ChatLoader() {
  const navigate = useNavigate();
  const { data, isLoading } = useQuery({
    queryKey: ["teamspaces"],
    queryFn: fetchTeamspaces,
  });
  const myTeamspaces = data?.myTeamspaces;
  // console.log(myTeamspaces);

  if (isLoading) {
    return (
      <div className="w-screen h-screen flex  justify-center items-center chatBackground ">
        <HexagonPulseLoader size={120} />
      </div>
    );
  }
  if (myTeamspaces) {
    return navigate("/chat/" + myTeamspaces?.[0]._id);
  }
  return null;
}

export default ChatLoader;
