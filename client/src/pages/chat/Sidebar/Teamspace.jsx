import { useQuery } from "@tanstack/react-query";
import { Command, Ellipsis, FileText, Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { fetchTeamspaces } from "../../../api/teamspace";
import { useParams } from "react-router-dom";

function Teamspace({ isCollapsed }) {
  //call backend
  const { data: myTeamspaces, isLoading } = useQuery({
    queryKey: ["teamspaces"],
    queryFn: fetchTeamspaces,
  });

  // console.log(data);

  console.log(isLoading);

  // const {myTeamspaces}= data
  if (isLoading) {
    return (
      <div className="flex-1 py-2 px-[10px] ">
        <div className="w-full h-full  rounded-lg">
          <div className="bg-[#4f4f4f] h-9 rounded-md animate-pulse"></div>
          <div className="bg-[#4f4f4f] h-15 mt-2 rounded-md animate-pulse"></div>
          <div className="bg-[#4f4f4f] h-9   mt-2 rounded-md animate-pulse"></div>
        </div>
      </div>
    );
  }

  return (
    <nav className="flex-1 py-2 px-[10px]">
      <div className=" text-lg text-white mb-2">
        <div
          href="#"
          className={`
                      flex items-center rounded-lg
                      transition-all duration-200 
                      text-white
                      ${isCollapsed ? " py-2 px-3" : "gap-3 px-3 py-2"}
                    `}
        >
          <div className="flex-shrink-0 flex items-center justify-center w-5 h-5">
            <Command size={20} />
          </div>
          <span
            className={`font-medium transition-all duration-300 overflow-hidden whitespace-nowrap ${
              isCollapsed ? "w-0 opacity-0" : "w-auto opacity-100"
            }`}
          >
            My Teamspaces
          </span>
        </div>
      </div>
      <ul className="space-y-2">
        {myTeamspaces?.map((item, index) => {
          return (
            <TeamspaceItem item={item} key={index} isCollapsed={isCollapsed} />
          );
        })}
      </ul>
    </nav>
  );
}

export default Teamspace;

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
function TeamspaceItem({ item, isCollapsed, index }) {
  const { teamspaceId } = useParams();

  item.active = item._id === teamspaceId;

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  console.log(item.google.refreshToken);

  useEffect(() => {
    if (!isCollapsed) {
      setIsMenuOpen(false);
    }
  }, [isCollapsed]);

  return (
    <li key={index}>
      <div
        className={`${
          item.active
            ? "bg-[#603b19] text-white"
            : "text-gray-300 hover:bg-[#444] hover:text-white"
        } rounded-lg flex flex-col overflow-visible relative`}
      >
        {/* Top row */}
        <div
          className={`
            flex items-center 
            transition-all duration-200
            relative
            ${isCollapsed ? "py-2 px-3" : "gap-3 px-3 py-2"}
          `}
        >
          {/* Icon */}
          <div className="flex-shrink-0 flex items-center justify-center w-5 h-5 scale-140">
            <img src="/chatIcon.svg" className="w-full opacity-80" />
          </div>

          {/* Team name */}
          <span
            className={`text-lg transition-all duration-300 overflow-hidden whitespace-nowrap ${
              isCollapsed ? "w-0 opacity-0" : "w-auto opacity-80"
            }`}
          >
            {item.name.length > 17 ? item.name.slice(0, 16) + "..." : item.name}
          </span>

          {/* Ellipsis menu toggle */}
          {!isCollapsed && item.active && (
            <span
              className="absolute right-2 top-2 hover:bg-[#603b19]/80 rounded-full p-1 text-gray-50/50 cursor-pointer hover:text-white transition-colors fadeIn"
              onClick={() => setIsMenuOpen((prev) => !prev)}
            >
              <Ellipsis />
            </span>
          )}

          {/* Dropdown menu */}
          {isMenuOpen && !isCollapsed && (
            <div className="absolute right-1 top-9 z-50 w-4/5 bg-[#333] rounded-lg p-2 flex flex-col gap-1 transition-opacity duration-200">
              {item.members.map((member, index) => (
                <div key={index} className="flex gap-2">
                  <div className="w-6 h-6 bg-[#4a4a4a] rounded flex items-center justify-center flex-shrink-0">
                    <span className="text-[#ff8412] font-medium text-sm">
                      {member.username[0].toUpperCase()}
                    </span>
                  </div>
                  {member.username}
                </div>
              ))}

              {/* Add members option */}
              <div className="flex gap-2 text-[#777] cursor-pointer hover:text-[#979797]">
                <div className="w-6 h-6 rounded flex items-center justify-center flex-shrink-0">
                  <Plus size={20} />
                </div>
                Add Members
              </div>
            </div>
          )}
        </div>

        {/* Active item extra row */}
        {item.active && !isCollapsed && (
          <div className="w-full flex px-3 gap-3 pb-2 duration-300">
            <div className="flex-shrink-0 flex items-center justify-center w-5 h-5 scale-140 opacity-0">
              <img src="/chatIcon.svg" className="w-full" />
            </div>

            <img
              src="/file.svg"
              alt=""
              className={`w-4 scale-110 ${
                item.google.refreshToken ? "opacity-100" : "opacity-50"
              }`}
            />
            <img
              src="/notion.svg"
              className={`w-5 h-5 scale-130  ${
                item.notion?.refreshToken ? "opacity-100" : "opacity-50"
              }`}
            />
          </div>
        )}
      </div>
    </li>
  );
}
