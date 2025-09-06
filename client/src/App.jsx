import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home/Home";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Privacy from "./pages/docs/Privacy";
import Terms from "./pages/docs/Terms";
import ChatPage from "./pages/chat/ChatPage";
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import ChatLoader from "./pages/ChatLoader";
import NotionUri from "./pages/NotionUri";

const queryClient = new QueryClient({
  deafultOptions: {
    query: {
      staleTime: 60 * 1000,
    },
  },
});
function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/chat/:teamspaceId" element={<ChatPage />} />
          <Route path="/chat" element={<ChatLoader />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/notion/callback" element={<NotionUri />} />
          <Route path="*" element={<div>NOT FOUND: 404</div>} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
