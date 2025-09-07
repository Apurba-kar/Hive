import { useEffect, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchMessages } from "../../api/query";
import { MessageCircle, Loader2 } from "lucide-react";
import ReactMarkdown from "react-markdown";
import HexagonalLoader from "../../components/HexagonalLoader";
function ChatArea({
  isLoading: isPosting,
  pendingMessage,
  isFetching: isLoading,
  messages,
  isUserLoading,
}) {
  const endRef = useRef(null);

  useEffect(() => {
    if (endRef.current) {
      endRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, pendingMessage]);

  if (isUserLoading) {
    return (
      <div className="flex-1 overflow-y-auto chatArea text-white flex justify-center items-center">
        {/* <div className="w-10 h-10 border-b-2 border-white rounded-full animate-spin"></div> */}
        <HexagonalLoader size={120} />
      </div>
    );
  }

  const filteredMessages = messages;

  if (!filteredMessages.length && !pendingMessage) {
    return (
      <div className="flex-1 overflow-y-auto chatArea text-gray-400 flex flex-col justify-center items-center gap-2">
        <MessageCircle size={28} />
        <span>No messages yet. Start your conversation!</span>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto chatArea px-1">
      {filteredMessages.map((message, index) => (
        <div
          key={index}
          className={`w-full flex mb-3 ${
            message.role === "user" ? "justify-end" : "justify-start"
          }`}
        >
          <div
            className={`px-4 py-2 rounded-2xl shadow-md ${
              message.role === "user"
                ? "bg-[#4a4a4a] text-white max-w-[65%]"
                : "bg-[#2c2c2c] text-white max-w-[75%]"
            }`}
          >
            {message.role === "user" ? (
              message.text
            ) : (
              <ReactMarkdown>{message.text}</ReactMarkdown>
            )}
          </div>
        </div>
      ))}

      {/* Pending user message */}
      {pendingMessage && (
        <div className="w-full flex mb-3 justify-end">
          <div className="px-4 py-2 rounded-2xl shadow-md bg-[#4a4a4a] text-white max-w-[65%]">
            {pendingMessage}
          </div>
        </div>
      )}

      {/* AI loading response */}
      {isPosting && pendingMessage && (
        <div className="w-full flex mb-3 justify-start">
          <div className="px-4 py-2 rounded-2xl shadow-md bg-[#2c2c2c] text-gray-200 max-w-[75%] flex items-center gap-2">
            {/* <Loader2 size={16} className="animate-spin" /> */}
            <div className="flex gap-1">
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
              <div
                className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                style={{ animationDelay: "0.1s" }}
              ></div>
              <div
                className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                style={{ animationDelay: "0.2s" }}
              ></div>
            </div>
          </div>
        </div>
      )}

      <div ref={endRef} />
    </div>
  );
}

export default ChatArea;
