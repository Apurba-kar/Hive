import {
  CircleSmall,
  Command,
  Ellipsis,
  FileText,
  MessageCircle,
  Plus,
} from "lucide-react";
import { fetchTeamspaces } from "../../../api/teamspace";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useNavigate, useParams } from "react-router-dom";
function Collaborations({ isCollapsed }) {
  const { teamspaceId } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { data, isLoading } = useQuery({
    queryKey: ["teamspaces"],
    queryFn: fetchTeamspaces,
  });

  if (isLoading) {
    return (
      <div className="flex-1 py-2 px-[10px] ">
        <div className="w-full h-full  rounded-lg">
          <div className="bg-[#4f4f4f] h-9 rounded animate-pulse"></div>
          <div className="bg-[#4f4f4f] h-9 mt-2 rounded animate-pulse"></div>
        </div>
      </div>
    );
  }

  console.log(data);

  const collaborations = data?.collaborations;
  console.log(collaborations);

  return (
    <nav
      className={`${
        collaborations.length == 0 && " flex flex-col"
      } flex-1  py-4 px-[10px]`}
    >
      <div className={` text-lg text-white mb-2 `}>
        <div
          href="#"
          className={`
                      flex items-center rounded-lg
                      transition-all duration-200 
                      text-white
                      ${isCollapsed ? " py-2 px-3" : "gap-3 px-3 py-2"}
                    `}
        >
          <div className="flex-shrink-0 flex items-center justify-center w-6 h-6">
            {/* <Command size={20} /> */}
            <img
              src="/collaborationIcon.svg"
              alt=""
              className="text-white h-5 w-5"
            />
          </div>
          <span
            className={`font-medium text-sm transition-all duration-300 text- overflow-hidden whitespace-nowrap ${
              isCollapsed ? "w-0 opacity-0" : "w-auto opacity-100"
            }`}
          >
            Collaborations
          </span>
        </div>
      </div>
      {collaborations.length ? (
        <ul className="space-y-2">
          {collaborations.map((item, index) => {
            item.active = item._id === teamspaceId;
            return (
              <li key={index}>
                <div
                  onClick={() => {
                    if (item.active) return;
                    window.location.href = `/chat/${item._id}`;
                    queryClient.invalidateQueries(["messages"]);
                  }}
                  className={`
                      flex items-center rounded-lg
                      transition-all duration-200 cursor-pointer
                      ${
                        item.active
                          ? "bg-[#603b19] text-white"
                          : "text-gray-300 hover:bg-[#444] hover:text-white"
                      }
                      ${isCollapsed ? " py-2 px-3" : "gap-3 px-3 py-2"}
                    `}
                >
                  <div className="flex-shrink-0 flex items-center justify-center w-5 h-5 scale-140">
                    <img src="/chatIcon.svg" className="w-full opacity-80" />
                  </div>
                  <span
                    className={`font-medium transition-all duration-300 overflow-hidden whitespace-nowrap ${
                      isCollapsed ? "w-0 opacity-0" : "w-auto opacity-100"
                    }`}
                  >
                    {item.name}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <div
          className={`text-center  text-white/60 mt-2 flex flex-col items-center flex-1 fadeIn font-medium ${
            isCollapsed ? " hidden" : ""
          }`}
        >
          <MessageCircle className="my-2" size={30} />
          You are not part of any collaborations yet
        </div>
      )}
    </nav>
  );
}

export default Collaborations;

const { collaborations } = {
  myTeamspaces: [
    {
      _id: "1",
      name: "My workspace 01",
      active: true,
      members: [
        {
          _id: "1",
          username: "John Doe",
        },
        {
          _id: "2",
          username: "Jane Doe",
        },
      ],
    },
    {
      _id: "2",
      name: "My workspace 02",
      active: false,
      members: [
        {
          _id: "1",
          username: "John Doe",
        },
        {
          _id: "3",
          username: "Bob Smith",
        },
      ],
    },
  ],
  collaborations: [
    {
      _id: "1",
      name: "Collaboration 01",
      members: [
        {
          _id: "1",
          username: "John Doe",
        },
        {
          _id: "4",
          username: "Alice Johnson",
        },
      ],
    },
  ],
};
