import { GoogleOAuthProvider, useGoogleLogin } from "@react-oauth/google";
import axios from "axios";
const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;
const VITE_BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
console.log(GOOGLE_CLIENT_ID);

function Google() {
  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <GoogleButton />
    </GoogleOAuthProvider>
  );
}
export default Google;

function GoogleButton() {
  async function handleResponse(response) {
    if (response && response.code) {
      try {
        await googleAuthHandler(response.code);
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
    <span
      className="text-xl flex justify-center gap-2 w-full max-w-sm px-4 py-[10px] rounded-lg bg-white  cursor-pointer hover:bg-gray-200"
      onClick={googleLogin}
    >
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/archive/c/c1/20170301123009%21Google_%22G%22_logo.svg"
        alt=""
        className="h-[28px]"
      />
      <span>Continue with Google</span>
    </span>
  );
}

async function googleAuthHandler(code) {
  alert(code);
  await axios.post(
    `${VITE_BACKEND_URL}/api/auth/google`,
    {
      code,
    },
    {
      withCredentials: true,
    }
  );
}
