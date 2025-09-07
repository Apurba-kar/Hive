import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Command,
  Ellipsis,
  FileText,
  Plus,
  SendHorizontal,
} from "lucide-react";
import { useEffect, useState } from "react";
import { addMemberToTeamspace, fetchTeamspaces } from "../../../api/teamspace";
import { useNavigate, useParams } from "react-router-dom";
import AddGoogle from "./AddGoogle";
import toast from "react-hot-toast";

function Teamspace({ isCollapsed, isModalOpen, setIsModalOpen }) {
  //call backend
  const { data, isLoading } = useQuery({
    queryKey: ["teamspaces"],
    queryFn: fetchTeamspaces,
  });

  const myTeamspaces = data?.myTeamspaces;
  // console.log(data);

  // console.log(isLoading);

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
                      text-white relative
                      ${isCollapsed ? " py-2 px-3" : "gap-3 px-3 py-2"}
                    `}
        >
          <div className="flex-shrink-0 flex items-center justify-center w-5 h-5">
            {/* <Command size={20} /> */}
            <img src="/spaceIcon.svg" alt="" className="text-white h-5 w-5" />
          </div>
          <span
            className={`font-medium text-sm transition-all duration-300 overflow-hidden whitespace-nowrap ${
              isCollapsed ? "w-0 opacity-0" : "w-auto opacity-100"
            }`}
          >
            My Teamspaces
          </span>
          <AddTeamspace
            isModalOpen={isModalOpen}
            setIsModalOpen={setIsModalOpen}
            isCollapsed={isCollapsed}
          />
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

function TeamspaceItem({ item, isCollapsed, index }) {
  const { teamspaceId } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  item.active = item._id === teamspaceId;

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (!isCollapsed) {
      setIsMenuOpen(false);
    }
  }, [isCollapsed]);

  return (
    <li
      key={index}
      onClick={() => {
        // navigate(`/chat/${item._id}`);
        if (item.active) return;
        window.location.href = `/chat/${item._id}`;
        queryClient.invalidateQueries(["messages"]);
      }}
      className="cursor-pointer"
    >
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
            <Dropdown item={item} setIsMenuOpen={setIsMenuOpen} />
          )}
        </div>

        {/* Active item extra row */}
        {item.active && !isCollapsed && (
          <div className="w-full flex px-3 gap-3 pb-2 duration-300">
            <div className="flex-shrink-0 flex items-center justify-center w-5 h-5 scale-140 opacity-0">
              <img src="/chatIcon.svg" className="w-full" />
            </div>
            {item?.google?.refreshToken ? (
              <img
                src="/file.svg"
                alt=""
                className={`w-4 scale-110 fadeInForIconActive `}
              />
            ) : (
              <AddGoogle teamspaceId={item._id} />
            )}

            {/* <img
              src="/file.svg"
              alt=""
              className={`w-4 scale-110  ${
                item.google.refreshToken
                  ? "fadeInForIconActive"
                  : "fadeInForIconInActive"
              }`}
            /> */}
            {!item?.notion?.refreshToken ? (
              <a
                href={`https://api.notion.com/v1/oauth/authorize?owner=user&client_id=25ed872b-594c-8048-9783-00374e9e6b4f&response_type=code&redirect_uri=http%3A%2F%2Flocalhost%3A5173%2Fnotion%2Fcallback&state=${teamspaceId}`}
              >
                <img
                  src="/notion.svg"
                  className={`w-5 h-5 scale-130 fadeInForIcon opacity-50 duration-200 fadeInForIconInActive`}
                />
              </a>
            ) : (
              <img
                src="/notion.svg"
                className={`w-5 h-5 scale-130 fadeInForIcon duration-200 ${
                  item?.notion?.refreshToken
                    ? "fadeInForIconActive"
                    : "fadeInForIconInActive"
                }`}
              />
            )}
          </div>
        )}
      </div>
    </li>
  );
}

function Dropdown({ item, setIsMenuOpen }) {
  const { teamspaceId } = useParams();
  const [addingMember, setAddingMember] = useState(false);
  const [newMember, setNewMember] = useState("");
  const { isPending, data, mutate } = useMutation({
    mutationFn: (email) => addMemberToTeamspace(teamspaceId, email),
    onSuccess: () => {
      toast("Member added !!", {
        // icon: "👏",
        style: {
          // borderRadius: "10px",
          background: "#777",
          color: "#fff",
        },
      });
      setIsMenuOpen(false);
    },
    onError: () => {
      toast("Invalid Email Id", {
        // icon: "👏",
        style: {
          // borderRadius: "10px",
          background: "#777",
          color: "orange",
        },
      });
    },
  });
  const handleAddMember = () => {
    setAddingMember(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    mutate(newMember);
  };

  // const handleKeyDown = (e) => {
  //   if (e.key === "Enter" && newMember.trim() !== "") {
  //     // 🔹 Add your logic to actually add the member
  //     console.log("New member:", newMember);

  //     // Reset state
  //     setNewMember("");
  //     setAddingMember(false);
  //   } else if (e.key === "Escape") {
  //     // Cancel on Escape
  //     setAddingMember(false);
  //     setNewMember("");
  //   }
  // };

  return (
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

      {/* Add members option / input */}
      {!addingMember ? (
        <div
          className="flex gap-2 text-[#777] cursor-pointer hover:text-[#979797]"
          onClick={handleAddMember}
        >
          <div className="w-6 h-6 rounded flex items-center justify-center flex-shrink-0">
            <Plus size={20} />
          </div>
          Add Members
        </div>
      ) : (
        <form
          className="bg-[#444] text-white h-8 rounded flex justify-between items-center"
          onSubmit={handleSubmit}
        >
          <input
            type="email"
            required={true}
            value={newMember}
            onChange={(e) => setNewMember(e.target.value)}
            // onKeyDown={handleKeyDown}
            placeholder="Enter email"
            autoFocus
            disabled={isPending}
            className="bg-[#444] text-white pl-1 h-8 border-none rounded w-95/100 outline-none"
          />
          <button className="relative pr-1" disabled={isPending}>
            {isPending ? (
              <div className="absolute top-0 left-0 w-full h-full bg-[#444] rounded flex items-center justify-center">
                <div className="w-6 h-6 border-b-2 border-white rounded-full animate-spin"></div>
              </div>
            ) : (
              <SendHorizontal className="w-5 cursor-pointer" />
            )}
          </button>
        </form>
      )}
    </div>
  );
}

function AddTeamspace({ isModalOpen, setIsModalOpen, isCollapsed }) {
  // const [isModalOpen, setIsModalOpen] = useState(false);
  if (isCollapsed) {
    return null;
  }

  return (
    <>
      <span
        className="absolute right-2 cursor-pointer text-white/60 hover:text-white fadeIn"
        onClick={() => setIsModalOpen(true)}
      >
        <Plus size={20} />
      </span>
    </>
  );
}
