import { CircleSmall, Command, Ellipsis, FileText, Plus } from "lucide-react";

const menuItems = [
  { icon: CircleSmall, label: "My workSpace 01", active: true },
  { icon: FileText, label: "My workSpace 01" },
  // { icon: MessageSquare, label: "Messages" },
  // { icon: Github, label: "GitHub" },
  // { icon: Settings, label: "Settings" },
];
function Teamspace({ isCollapsed }) {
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
        {menuItems.map((item, index) => {
          return (
            <li key={index}>
              <div
                className={`${
                  item.active
                    ? "bg-[#603b19] text-white"
                    : "text-gray-300 hover:bg-[#444] hover:text-white"
                } rounded-lg flex flex-col overflow-visible`}
              >
                <div
                  className={`
                      flex items-center 
                      transition-all duration-200
                      relative
                      ${isCollapsed ? " py-2 px-3" : "gap-3 px-3 py-2"}
                    `}
                >
                  <div className="flex-shrink-0 flex items-center justify-center w-5 h-5 scale-140">
                    <img src="/chatIcon.svg" className="w-full opacity-80" />
                  </div>
                  <span
                    className={`text-lg transition-all duration-300 overflow-hidden whitespace-nowrap ${
                      isCollapsed ? "w-0 opacity-0" : "w-auto opacity-80"
                    }`}
                  >
                    {item.label}
                  </span>
                  {item.active && !isCollapsed && (
                    <>
                      <span className="absolute fadeIn right-3 top-3 text-gray-50/50">
                        {" "}
                        <Ellipsis />
                      </span>
                      <div className="absolute right-1 top-9 z-50 w-4/5 bg-[#333] rounded-lg p-2 flex flex-col gap-1 opacity-100  transition-opacity duration-200 group-hover:opacity-100">
                        <div className="flex gap-2">
                          <div className="w-6 h-6 bg-[#4a4a4a] rounded flex items-center justify-center flex-shrink-0">
                            <span className="text-[#ff8412]  font-medium text-sm">
                              U
                            </span>
                          </div>
                          Aswanth
                        </div>{" "}
                        <div className="flex gap-2">
                          <div className="w-6 h-6 bg-[#4a4a4a] rounded flex items-center justify-center flex-shrink-0">
                            <span className="text-[#ff8412]  font-medium text-sm">
                              U
                            </span>
                          </div>
                          Aswanth
                        </div>{" "}
                        <div className="flex gap-2 text-[#777] cursor-pointer hover:text-[#979797]">
                          <div className="w-6 h-6  rounded flex items-center justify-center flex-shrink-0">
                            <span className="  font-medium text-sm">
                              <Plus size={20} />
                            </span>
                          </div>
                          Add Members
                        </div>
                      </div>
                    </>
                  )}
                </div>
                {item.active && !isCollapsed && (
                  <div className=" w-full flex px-3 gap-3 pb-2 duration-300 ">
                    <div className="flex-shrink-0 flex items-center justify-center w-5 h-5 scale-140 opacity-0">
                      <img src="/chatIcon.svg" className="w-full " />
                    </div>
                    <img
                      src="/notion.svg"
                      className="w-5 h-5 scale-130 text-green-500"
                    />
                    <FileText size={20} className="scale-120" />
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default Teamspace;
