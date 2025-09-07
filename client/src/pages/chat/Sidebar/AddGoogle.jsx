import { GoogleOAuthProvider, useGoogleLogin } from "@react-oauth/google";
import axios from "axios";
import { useNavigate } from "react-router-dom";
const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;
const VITE_BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

function AddGoogle({ teamspaceId }) {
  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <GoogleButton teamspaceId={teamspaceId} />
    </GoogleOAuthProvider>
  );
}
export default AddGoogle;

function GoogleButton({ teamspaceId }) {
  const navigate = useNavigate();
  async function handleResponse(response) {
    if (response && response.code) {
      try {
        await googleAuthHandler(response.code, teamspaceId);
        navigate("/chat");
      } catch (err) {
        console.log(err);
      }
    }
  }
  const googleLogin = useGoogleLogin({
    onSuccess: handleResponse,
    onError: handleResponse,
    flow: "auth-code",
    scope:
      "https://www.googleapis.com/auth/documents.readonly https://www.googleapis.com/auth/documents https://www.googleapis.com/auth/drive.readonly",
  });
  return (
    <img
      onClick={googleLogin}
      src="/file.svg"
      alt=""
      className={`w-4 scale-110 fadeInForIconInActive `}
    />
  );
}

async function googleAuthHandler(code, teamspaceId) {
  //   alert("user logged in");
  await axios.post(
    `${VITE_BACKEND_URL}/api/add/google/callback`,
    {
      code,
      state: teamspaceId,
    },
    {
      withCredentials: true,
    }
  );
  window.reload();
}
