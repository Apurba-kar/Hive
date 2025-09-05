import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className=" bg-amber-00 flex  justify-between">
      <div className="group_1 flex">
        <img src="/logo.svg" className="h-12" />
        <h1
          className="text-5xl text-white logo"
          style={{
            fontWeight: "300",
            letterSpacing: "0px",
          }}
        >
          HivE
        </h1>
      </div>
      <div className="group_2  flex gap-4 py-1">
        <Link
          to={"/signup"}
          className="bg-[#1c1c1c] text-white hover:bg-[#1c1c1c]/80 flex items-center px-5 text-xl rounded-lg"
          style={{
            boxShadow: "0 0 0 0.5px #ff9737",
          }}
        >
          Sign up
        </Link>
        <Link
          to={"/login"}
          className="flex items-center px-5 text-xl rounded-lg bg-[#ff9737] hover:bg-[#ff9737]/80"
        >
          Log in
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
