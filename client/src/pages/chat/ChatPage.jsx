import { useState, useRef, useEffect } from "react";
import SideBar from "./Sidebar/SideBar";
import { ArrowUp } from "lucide-react";
import ChatArea from "./ChatArea";
import { useMutation } from "@tanstack/react-query";
import { sendQuery } from "../../api/query";
import { useParams } from "react-router-dom";
const text = ["All", "Notion", "Docs", "Slack"];

function ChatPage() {
  const [value, setValue] = useState("");
  const textareaRef = useRef(null);
  const { teamspaceId } = useParams();

  console.log(teamspaceId);

  const { mutate, data, isLoading } = useMutation({
    mutationFn: sendQuery,
    onSuccess: (data) => {
      alert(data);
      // alert("success");
    },
    onError: () => {
      alert("error");
    },
  });

  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = "auto"; // reset height
      textarea.style.height = Math.min(textarea.scrollHeight, 200) + "px"; // grow until 200px
    }
  }, [value]);

  return (
    <div className="w-screen h-screen bg-[#1c1c1c] flex overflow-hidden">
      <SideBar />
      <div className="flex-1 text-white chatBackground  relative overflow-hidden p-4 ">
        <div
          className="h-full mx-auto max-w-4xl flex flex-col"
          style={{
            zIndex: 1,
          }}
        >
          {/* //* Chat area */}
          <ChatArea />

          {/* Inputbox */}
          <form
            className="inputBox w-full flex flex-col rounded-2xl p-2 bg-[#1c1c1c]"
            onSubmit={(e) => {
              e.preventDefault();
              mutate(value);
            }}
            style={{
              zIndex: 1,
            }}
          >
            <textarea
              ref={textareaRef}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              className=" text-white w-full resize-none overflow-y-auto rounded-md px-2 py-2 outline-none"
              placeholder="Ask me anything..."
              style={{ maxHeight: "200px" }}
            />
            <div className="flex justify-between items-center mt-2">
              {/* Tabs */}
              <div className="flex gap-2 flex-wrap">
                {text.map((item, index) => (
                  <span
                    className={`${
                      index === 0 ? "bg-[#603b19] border border-[#915116]" : ""
                    } px-4 py-1 bg-[#333]  text-white rounded-2xl cursor-pointer`}
                    key={index}
                  >
                    {item}
                  </span>
                ))}
              </div>

              {/* Send button */}
              <button
                type="submit"
                className={`bg-white hover:bg-gray-200 cursor-pointer  rounded-full w-8 h-8 flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed`}
                disabled={!value.trim().length}
              >
                <ArrowUp className="text-[#333]" size={18} />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ChatPage;
