import { useState, useEffect } from "react";
import { Chatbot } from "supersimpledev";
import dayjs from "dayjs";

import ChatInput from "./components/ChatInput";
import ChatMessages from "./components/ChatMessages";

import "./App.css";

function App() {
  const [chatMessages, setChatMessages] = useState([
    // { message: "hello chatbot", sender: "user", id: "id1" },
    // {
    //   message: "Hi, how can I help you today?",
    //   sender: "bot",
    //   id: "id2",
    // },
    // { message: "can you get me todays date?", sender: "user", id: "id3" },
    // { message: "Sure, today is November 26", sender: "bot", id: "id4" },
  ]);

  useEffect(() => {
    Chatbot.addResponses({
      "bye goodbye": "Bye👋, have a great day.",
      "current time": function () {
        return `Current time: ${dayjs().format("hh:mm:ss A (Z)")}`;
      },
      "who's the richest man in his 30s?":
        "Kamalveer Singh is the richest man in his 30s, he's also known as Kamal Stark.",
    });
  }, []);

  return (
    <div className="app-container">
      <ChatMessages chatMessages={chatMessages} />
      <ChatInput
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}
      />
    </div>
  );
}

export default App;
