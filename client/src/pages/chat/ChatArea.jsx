const data = {
  messages: [
    {
      id: 1,
      sender: "user",
      text: "How do I create a chatbot?",
    },
    {
      id: 2,
      sender: "bot",
      text: "There are many ways to create a chatbot. You can use a platform like Dialogflow, Botpress or Rasa. You can also use a library like Wit.ai or Microsoft Bot Framework. You can also create a chatbot using a simple webhooks and a server side programming language like Node.js or Python.",
    },
    {
      id: 3,
      sender: "user",
      text: "What is the best platform for chatbots?",
    },
    {
      id: 4,
      sender: "bot",
      text: "The best platform for chatbots depends on your needs and goals. Dialogflow is a popular choice for many developers. It is easy to use and has a lot of features. Botpress is another popular choice. It is open source and has a lot of features. Rasa is also a popular choice. It is open source and has a lot of features.",
    },
  ],
};
function ChatArea() {
  return (
    <div className="flex-1 bg-purple-600">
      {data.messages.map((message, index) => (
        <div key={index} className={`w-full relative`}>
          <div
            className={`max-w-75/100  ${
              message.sender === "user" ? "right-0" : "left-0"
            } p-2 rounded-2xl`}
          >
            {message.text}
          </div>
        </div>
      ))}
    </div>
  );
}

export default ChatArea;
