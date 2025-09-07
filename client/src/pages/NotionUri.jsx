import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchTeamspaces } from "../api/teamspace";
import HexagonPulseLoader from "../components/HexagonalLoader";
import { useEffect } from "react";
import axios from "../api/axios";
import toast from "react-hot-toast";

function NotionUri() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const notionAuthCode = searchParams.get("code");
  const teamspaceId = searchParams.get("state");
  console.log(notionAuthCode, teamspaceId);

  useEffect(() => {
    async function uploadNotion(code, state) {
      try {
        const res = await axios.get(
          `/api/add/notion/callback?code=${code}&state=${state}`
        );
        toast("Notion connected successfully!", {
          // icon: "👏",
          style: {
            // borderRadius: "10px",
            background: "#777",
            color: "#fff",
          },
        });

        setTimeout(() => navigate("/chat"), 1000);
        if (res.status !== 200) {
          throw new Error("Failed to upload Notion data");
        }
      } catch (err) {
        console.error("Failed to upload Notion data:", err.message);
      }
    }

    if (notionAuthCode && teamspaceId) {
      uploadNotion(notionAuthCode, teamspaceId);
    }
  }, [notionAuthCode, teamspaceId, navigate]);

  return (
    <div className="w-screen h-screen flex  justify-center items-center chatBackground ">
      <HexagonPulseLoader size={120} />
    </div>
  );
}

export default NotionUri;
