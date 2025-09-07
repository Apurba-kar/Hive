import { useState, useRef, useEffect } from "react";
import SideBar from "./Sidebar/SideBar";
import { ArrowUp, Loader2 } from "lucide-react";
import ChatArea from "./ChatArea";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { fetchMessages, postMessage } from "../../api/query";
import Up from "./Nothing/Up";
import Down from "./Nothing/Down";
import { fetchUser } from "../../api/auth";

const tabs = ["all", "notion", "docs"];

function ChatPage({ isModalOpen, setIsModalOpen }) {
  const [value, setValue] = useState("");
  const [hasStartedChat, setHasStartedChat] = useState(false);

  const [activeTab, setActiveTab] = useState("all");
  const [pendingMessage, setPendingMessage] = useState(null);
  const textareaRef = useRef(null);
  const { teamspaceId } = useParams();
  const queryClient = useQueryClient();
  const messageRefs = useRef([]);
  const { data: messages = [], isLoading: isFetching } = useQuery({
    queryKey: ["messages"],
    queryFn: () => fetchMessages(teamspaceId),
  });
  const { isLoading: isUserLoading, data: userData } = useQuery({
    queryKey: ["user"],
    queryFn: fetchUser,
  });
  const username = userData?.username;
  const { mutate, isPending: isLoading } = useMutation({
    mutationFn: async (message) => {
      await postMessage(message, teamspaceId, activeTab);
    },
    onSuccess: () => {
      setValue("");
      queryClient.invalidateQueries(["messages"]);
      setPendingMessage(null);
    },
    onError: () => {
      setPendingMessage(null);
      alert("Something went wrong. Please try again.");
    },
  });

  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = "auto";
      textarea.style.height = Math.min(textarea.scrollHeight, 200) + "px";
    }
  }, [value]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (value.trim().length) {
      const userMessage = value.trim();
      setPendingMessage(userMessage);
      mutate(userMessage);
      setValue("");

      if (!hasStartedChat) {
        setHasStartedChat(true);
      }
    }
  };

  return (
    <div className="w-screen h-screen bg-[#1c1c1c] flex overflow-hidden">
      <SideBar isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen} />
      <div className="flex-1 text-white chatBackground relative overflow-hidden p-4">
        <div
          className="h-full mx-auto max-w-4xl flex flex-col"
          style={{ zIndex: 1 }}
        >
          {/* Chat area */}
          {!messages.length && !isFetching && !hasStartedChat ? (
            <Up username={username} />
          ) : (
            <ChatArea
              isUserLoading={isUserLoading}
              isLoading={isLoading}
              pendingMessage={pendingMessage}
              isFetching={isFetching}
              messages={messages}
              messageRefs={messageRefs}
            />
          )}
          {/* Prompt Scrollbar with Hover Preview */}
          <div className="absolute right-4 xl:right-18 top-20 hidden md:flex flex-col gap-3 group">
            {/* Bars */}
            {messages.map((msg, idx) =>
              msg.role === "user" ? (
                <div
                  key={idx}
                  onClick={() =>
                    messageRefs.current[idx]?.scrollIntoView({
                      behavior: "smooth",
                    })
                  }
                  className="w-10 h-1 bg-[#fff]/50 hover:bg-white cursor-pointer rounded transition"
                />
              ) : null
            )}

            {/* Hover Preview Panel */}
            <div className="absolute right-full mr-2 top-0 hidden group-hover:flex flex-col gap-2 bg-[#2c2c2c] p-3 rounded-lg shadow-lg max-h-80 overflow-y-auto">
              {messages
                .filter((msg) => msg.role === "user")
                .map((msg, idx) => (
                  <div
                    key={idx}
                    onClick={() =>
                      messageRefs.current[idx]?.scrollIntoView({
                        behavior: "smooth",
                      })
                    }
                    className="text-sm text-gray-200/80 hover:text-white cursor-pointer truncate max-w-[160px]"
                  >
                    {msg.text.slice(0, 30)}
                    {/* first 10 chars */}
                  </div>
                ))}
            </div>
          </div>

          {/* Inputbox */}

          <div
            className={`transition-all duration-700 ${
              hasStartedChat || messages.length > 0
                ? "opacity-100 translate-y-0"
                : "opacity-100 translate-y-0 "
            }`}
          >
            <form
              className="inputBox w-full flex flex-col rounded-2xl p-3 bg-[#1c1c1c]"
              onSubmit={handleSubmit}
              style={{
                zIndex: 1,
                boxShadow: "0 0 6px rgba(255, 132, 18,0.5)",
              }}
            >
              <textarea
                ref={textareaRef}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmit(e);
                  }
                }}
                className="text-white w-full resize-none overflow-y-auto rounded-md px-3 py-2 bg-transparent outline-none transition"
                placeholder="Ask me anything..."
                style={{ maxHeight: "200px" }}
              />

              <div className="flex justify-between items-center mt-2">
                {/* Tabs */}
                <div className="flex gap-2 flex-wrap">
                  {tabs.map((item, index) => (
                    <span
                      onClick={() => setActiveTab(item)}
                      className={`px-4 py-1 text-sm rounded-2xl cursor-pointer transition ${
                        activeTab === item
                          ? "bg-[#603b19] border border-[#915116] text-white"
                          : "bg-[#333] border border-[#333] text-gray-300 hover:bg-[#444]"
                      }`}
                      key={index}
                    >
                      {item}
                    </span>
                  ))}
                </div>

                {/* Send button */}
                <button
                  type="submit"
                  className={`bg-[#ff8412] hover:bg-[#ff8412]/90 cursor-pointer rounded-full w-9 h-9 flex items-center justify-center transition disabled:opacity-50 disabled:cursor-not-allowed`}
                  disabled={!value.trim().length || isLoading}
                >
                  {isLoading ? (
                    <Loader2 className="text-[#333] animate-spin" size={18} />
                  ) : (
                    <ArrowUp className="text-[#333]" size={18} />
                  )}
                </button>
              </div>
            </form>
          </div>

          {!messages.length && !isFetching && !hasStartedChat && <Down />}
        </div>
      </div>
    </div>
  );
}

export default ChatPage;
