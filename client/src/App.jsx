import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home/Home";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import ChatPage from "./pages/chat/ChatPage";
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import ChatLoader from "./pages/ChatLoader";
import NotionUri from "./pages/NotionUri";
import { useState } from "react";
import CreateTeamspace from "./components/CreateTeamspace";
import { Toaster } from "react-hot-toast";

const queryClient = new QueryClient({
  deafultOptions: {
    query: {
      staleTime: 60 * 1000,
    },
  },
});

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <QueryClientProvider client={queryClient}>
      {isModalOpen && (
        <div className="fixed z-50 top-0 left-0 w-full h-full flex justify-center items-center">
          <div
            className="fixed top-0 left-0 w-full h-full bg-black/50"
            onClick={() => setIsModalOpen(false)}
          ></div>
          <CreateTeamspace setIsModalOpen={setIsModalOpen} />
        </div>
      )}
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          {/* <Route path="/privacy" element={<Privacy />} /> */}
          {/* <Route path="/terms" element={<Terms />} /> */}
          <Route
            path="/chat/:teamspaceId"
            element={
              <ChatPage
                isModalOpen={isModalOpen}
                setIsModalOpen={setIsModalOpen}
              />
            }
          />
          <Route path="/chat" element={<ChatLoader />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/notion/callback" element={<NotionUri />} />
          <Route path="*" element={<div>NOT FOUND: 404</div>} />
        </Routes>
      </BrowserRouter>
      <Toaster />
    </QueryClientProvider>
  );
}

export default App;
