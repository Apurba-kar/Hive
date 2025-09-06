import { useQuery } from "@tanstack/react-query";
import { fetchUser } from "../../../api/auth";

function Footer({ isCollapsed }) {
  const isPending = true;

  const { isLoading, data } = useQuery({
    queryKey: ["user"],
    queryFn: fetchUser,
  });

  if (isLoading) {
    return (
      <div className="p-4 border-t border-[#444]">
        <div className="h-9 w-full bg-[#4f4f4f] rounded animate-pulse"></div>
      </div>
    );
  }

  const { username, email } = data;
  return (
    <div className="p-4 border-t border-[#444]">
      <div className={`flex items-center  gap-3`}>
        <div className="w-8 h-8 bg-[#4a4a4a] rounded flex items-center justify-center flex-shrink-0">
          <span className="text-[#ff8412]  font-medium text-xl">
            {username[0].toUpperCase()}
          </span>
        </div>
        <div
          className={`transition-all duration-300 overflow-hidden ${
            isCollapsed ? "w-0 opacity-0" : "w-auto opacity-100"
          }`}
        >
          <p className="text-gray-200 font-medium text-sm whitespace-nowrap">
            {username}
          </p>
          <p className="text-gray-400 text-xs whitespace-nowrap">{email}</p>
        </div>
      </div>
    </div>
  );
}

export default Footer;
