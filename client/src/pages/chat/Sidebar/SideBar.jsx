import { useState } from "react";
import {
  Home,
  FileText,
  MessageSquare,
  Github,
  Settings,
  PanelLeft,
  CircleSmall,
  X,
  Command,
  Ellipsis,
  Plus,
} from "lucide-react";

import Footer from "./Footer";
import Teamspace from "./Teamspace";
import Collaborations from "./Collaborations";

// const menuItems = [
//   { icon: CircleSmall, label: "My workSpace 01", active: true },
//   { icon: FileText, label: "My workSpace 01" },
//   // { icon: MessageSquare, label: "Messages" },
//   // { icon: Github, label: "GitHub" },
//   // { icon: Settings, label: "Settings" },
// ];
function SideBar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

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
        className="fixed top-4 left-4 z-10 lg:hidden bg-[#333] text-gray-300 p-2 rounded-md hover:bg-[#444] transition-colors cursor-pointer"
      >
        <PanelLeft size={20} />
      </button>

      {/* Sidebar */}
      <div
        className={`
          fixed lg:static
          top-0 left-0
          h-screen
          bg-[#1c1c1c]
          transition-all duration-300 ease-in-out
          z-50 lg:z-auto
          flex flex-col
           
          overflow-clip
          ${
            isMobileOpen
              ? "translate-x-0"
              : "-translate-x-full lg:translate-x-0"
          }
          ${isCollapsed ? "w-16" : "w-64"}
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 ">
          <div className="flex items-center min-w-0">
            {!isCollapsed && (
              <>
                <img src="/logo.svg" className="h-7 scale-125" />
                <h2
                  className="text-gray-200 truncate ml-6 text-xl scale-180"
                  style={{
                    fontWeight: "200",
                  }}
                >
                  HivE
                </h2>
              </>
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
        <Teamspace isCollapsed={isCollapsed} />

        <Collaborations />

        {/* Footer */}
        <Footer isCollapsed={isCollapsed} />
      </div>
    </>
  );
}

export default SideBar;
