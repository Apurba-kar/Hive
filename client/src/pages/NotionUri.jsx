import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchTeamspaces } from "../api/teamspace";
import HexagonPulseLoader from "../components/HexagonalLoader";
import { useEffect } from "react";

function NotionUri() {
  // const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const notionAuthCode = searchParams.get("code");
  const teamspaceId = searchParams.get("state");
  console.log(notionAuthCode, teamspaceId);

  useEffect(() => {
    if (notionAuthCode && teamspaceId) {
      // const navigate = useNavigate();
      // navigate("/chat/" + teamspaceId);
    }
  }, [notionAuthCode, teamspaceId]);
  //   if (isLoading) {
  return (
    <div className="w-screen h-screen flex  justify-center items-center chatBackground ">
      <HexagonPulseLoader size={120} />
    </div>
  );
}

export default NotionUri;
