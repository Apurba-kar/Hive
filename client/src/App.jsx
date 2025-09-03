import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Privacy from "./pages/docs/Privacy";
import Terms from "./pages/docs/Terms";
import AuthPage from "./pages/auth/AuthPage";
import ChatPage from "./pages/Chat/ChatPage";

const queryClient = new QueryClient({
  deafultOptions: {
    query: {
      staleTime: 60 * 1000, // 1 min(expiry time for API data)
      // we can also set this to 0
    },
  },
});
function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          {/* <Route path="/" element={<Home />} /> */}
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/" element={<ChatPage />} />
          <Route path="*" element={<div>NOT FOUND: 404</div>} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
