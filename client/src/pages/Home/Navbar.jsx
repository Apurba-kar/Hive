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
        <button
          className="bg-[#1c1c1c] text-white  px-5 text-xl rounded-lg"
          style={{
            boxShadow: "0 0 0 0.5px #ff9737",
          }}
        >
          Sign up
        </button>
        <button className=" px-5 text-xl rounded-lg bg-[#ff9737]">
          Log in
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
