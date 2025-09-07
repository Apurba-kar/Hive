function Up({ username }) {
  return (
    <div className="flex-1 flex flex-col justify-end items-center gap-2">
      <h1
        className="text-7xl "
        style={{
          fontWeight: "500",
        }}
      >
        <span className="text-[#ff8412]">Hello,</span> {username}
      </h1>
      <h1 className="text-5xl mb-5 font-light bg-gradient-to-r from-white to-[#a4a4a4] bg-clip-text text-transparent">
        What can I help you with today?
      </h1>
    </div>
  );
}

export default Up;
