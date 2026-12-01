import dayjs from "dayjs";
import { useState } from "react";
import { Chatbot } from "supersimpledev";
import "./ChatInput.css";

export default function ChatInput({ chatMessages, setChatMessages }) {
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  function saveInputText(event) {
    setInputText(event.target.value);
  }

  async function sendMessage() {
    if (isLoading || inputText === "") {
      return;
    }

    setIsLoading(true);

    setInputText("");

    const tempChatMessages = [
      ...chatMessages,
      {
        message: inputText,
        sender: "user",
        id: crypto.randomUUID(),
        time: dayjs().valueOf(),
      },
      {
        message: (
          <img
            className="loading-spinner"
            src="https://supersimple.dev/images/loading-spinner.gif"
          />
        ),
        sender: "bot",
        id: crypto.randomUUID(),
      },
    ];

    setChatMessages(tempChatMessages);

    /* getting response from external chatbot library */
    const response = await Chatbot.getResponseAsync(inputText);

    setChatMessages([
      /* remove the loading text from bot */
      ...tempChatMessages.slice(0, -1),
      {
        message: response,
        sender: "bot",
        id: crypto.randomUUID(),
        time: dayjs().valueOf(),
      },
    ]);

    setIsLoading(false);
  }

  function handleEnter(event) {
    if (event.key == "Enter") {
      sendMessage();
    } else if (event.key == "Escape") {
      setInputText("");
    }
  }

  function clearMessages() {
    setChatMessages([]);

    // Here, we could also run:
    // localStorage.setItem('messages', JSON.stringify([]));

    // However, because chatMessages is being updated, the
    // useEffect in the App component will run, and it will
    // automatically update messages in localStorage to be [].
  }

  return (
    <div className="chat-input-container">
      <input
        className="chat-input"
        type="text"
        placeholder="Send a message to Chatbot"
        size="30"
        onChange={saveInputText}
        onKeyDown={handleEnter}
        value={inputText}
      />
      <button onClick={sendMessage} className="send-button">
        Send
      </button>
      <button onClick={clearMessages} className="clear-button">
        Clear
      </button>
    </div>
  );
}
