import { CircleSmall, Command, Ellipsis, FileText, Plus } from "lucide-react";

const menuItems = [
  { icon: CircleSmall, label: "My workSpace 01", active: true },
  { icon: FileText, label: "My workSpace 01" },
  // { icon: MessageSquare, label: "Messages" },
  // { icon: Github, label: "GitHub" },
  // { icon: Settings, label: "Settings" },
];
function Collaborations({ isCollapsed }) {
  return (
    <nav className="flex-1 py-4 px-[10px]">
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
            Collaborations
          </span>
        </div>
      </div>

      <ul className="space-y-2">
        {menuItems.map((item, index) => {
          return (
            <li key={index}>
              <a
                href="#"
                className={`
                      flex items-center rounded-lg
                      transition-all duration-200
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
                  {item.label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default Collaborations;
