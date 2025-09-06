import { useNavigate } from "react-router-dom";
// import { useTeamspace } from "../hooks/useTeamspace";
import { useQuery } from "@tanstack/react-query";
import { fetchTeamspaces } from "../api/teamspace";

function ChatLoader() {
  const navigate = useNavigate();
  const { data: myTeamspaces, isLoading } = useQuery({
    queryKey: ["teamspaces"],
    queryFn: fetchTeamspaces,
  });
  console.log(myTeamspaces);

  if (isLoading) {
    return (
      <div className="w-screen h-screen flex bg-amber-500 justify-center items-center ">
        Loading
      </div>
    );
  }
  if (myTeamspaces) {
    return navigate("/chat/" + myTeamspaces?.[0]._id);
  }
  return null;
}

export default ChatLoader;
