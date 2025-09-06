function Down() {
  return (
    <div className="flex-1  flex flex-col">
      <h1 className="text-3xl mt-4 bg-gradient-to-r from-white via-[#000] to-[#000] bg-clip-text text-transparent">
        With hive you can ...
      </h1>
      <div className="mb-4 mt-2   flex-1 flex gap-6">
        {dataArr.map((item, index) => (
          <div
            className="flex-1 bg-gradient-to-br from-[#6b5540]/20 via-[] to-[#252525]/80 rounded-xl px-2 py-3"
            key={index}
          >
            <h1
              className="text-lg  leading-tight mb-3"
              style={{
                fontWeight: "400",
              }}
            >
              {" "}
              {item.title}
            </h1>
            <p className=" leading-tight text-[#bbb]">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Down;

function Box() {}

const dataArr = [
  {
    title: "Go beyond basic keywords with our intelligent search",
    description:
      "Find what you need faster with natural language search, smart filters, and related results, even when keywords don’t match.",
  },
  {
    title: "Intelligent Notifications",
    description:
      "Hive tracks topics and projects you care about, notifying you of key conversations, file updates, and changes via email so you never miss a critical update.",
  },
  {
    title: "Proactive Task & Reminders",
    description:
      "Turn any conversation into a task with actionable reminders. Set smart prompts directly in chat like:",
  },
];
