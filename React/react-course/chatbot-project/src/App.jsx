import { useState, useEffect } from "react";
import { Chatbot } from "supersimpledev";
import dayjs from "dayjs";

import ChatInput from "./components/ChatInput";
import ChatMessages from "./components/ChatMessages";

import "./App.css";

function App() {
  const [chatMessages, setChatMessages] = useState(
    JSON.parse(localStorage.getItem("messages")) || [],
  );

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

  useEffect(() => {
    localStorage.setItem("messages", JSON.stringify(chatMessages));
  }, [chatMessages]);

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
