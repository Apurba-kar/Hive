function Footer({ isCollapsed }) {
  return (
    <div className="p-4 border-t border-[#444]">
      <div className={`flex items-center transition-all duration-300 gap-3`}>
        <div className="w-8 h-8 bg-[#4a4a4a] rounded flex items-center justify-center flex-shrink-0">
          <span className="text-[#ff8412]  font-medium text-xl">U</span>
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
  );
}

export default Footer;
