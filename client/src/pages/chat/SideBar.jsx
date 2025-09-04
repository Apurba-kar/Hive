import { useState } from "react";
import {
  Home,
  FileText,
  MessageSquare,
  Github,
  Settings,
  PanelLeft,
  X,
} from "lucide-react";

function SideBar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const menuItems = [
    { icon: Home, label: "Home", active: true },
    { icon: FileText, label: "Documents" },
    { icon: MessageSquare, label: "Messages" },
    { icon: Github, label: "GitHub" },
    { icon: Settings, label: "Settings" },
  ];

  return (
    <>
      {/* Mobile overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Mobile toggle button */}
      <button
        onClick={() => setIsMobileOpen(true)}
        className="fixed top-4 left-4 z-50 lg:hidden bg-[#333] text-gray-300 p-2 rounded-md hover:bg-[#444] transition-colors cursor-pointer"
      >
        <PanelLeft size={20} />
      </button>

      {/* Sidebar */}
      <div
        className={`
          fixed lg:static
          top-0 left-0
          h-screen
          bg-[#333]
          transition-all duration-300 ease-in-out
          z-50 lg:z-auto
          flex flex-col
          border-r border-[#444]
          ${
            isMobileOpen
              ? "translate-x-0"
              : "-translate-x-full lg:translate-x-0"
          }
          ${isCollapsed ? "w-16" : "w-64"}
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-[#444]">
          <div className="flex items-center min-w-0">
            {!isCollapsed && (
              <h2 className="text-gray-200 font-bold text-lg truncate">
                Dashboard
              </h2>
            )}
          </div>

          {/* Desktop collapse button */}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="hidden lg:block text-gray-400 hover:bg-[#444] p-2 rounded transition-colors cursor-pointer flex-shrink-0"
            style={{ minWidth: "36px", minHeight: "36px" }}
          >
            <PanelLeft
              size={20}
              className={`transition-transform duration-300 ${
                isCollapsed ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Mobile close button */}
          <button
            onClick={() => setIsMobileOpen(false)}
            className="lg:hidden text-gray-400 hover:bg-[#444] p-2 rounded transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-4 px-[10px]">
          <ul className="space-y-2">
            {menuItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <li key={index}>
                  <a
                    href="#"
                    className={`
                      flex items-center rounded-lg
                      transition-all duration-200
                      ${
                        item.active
                          ? "bg-[#555] text-white"
                          : "text-gray-300 hover:bg-[#444] hover:text-white"
                      }
                      ${isCollapsed ? " py-2 px-3" : "gap-3 px-3 py-2"}
                    `}
                  >
                    <div className="flex-shrink-0 flex items-center justify-center w-5 h-5">
                      <Icon size={20} />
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

        {/* Footer */}
        <div className="p-4 border-t border-[#444]">
          <div
            className={`flex items-center transition-all duration-300 gap-3`}
          >
            <div className="w-8 h-8 bg-[#555] rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-gray-200 text-sm font-medium">U</span>
            </div>
            <div
              className={`transition-all duration-300 overflow-hidden ${
                isCollapsed ? "w-0 opacity-0" : "w-auto opacity-100"
              }`}
            >
              <p className="text-gray-200 font-medium text-sm whitespace-nowrap">
                Aswanth balaji
              </p>
              <p className="text-gray-400 text-xs whitespace-nowrap">
                24je0937@iitism.ac.in{" "}
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default SideBar;
