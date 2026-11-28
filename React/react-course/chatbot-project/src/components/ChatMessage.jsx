import BotProfileImage from "../assets/bot.jpg";
import UserProfileImage from "../assets/user.jpg";
import "./ChatMessage.css";

export default function ChatMessage({ message, sender }) {
  return (
    <div
      className={sender === "user" ? "chat-message-user" : "chat-message-bot"}
    >
      {sender === "bot" && (
        <img src={BotProfileImage} className="message-sender-profile" />
      )}
      <div className="chat-message-text">{message}</div>
      {sender === "user" && (
        <img src={UserProfileImage} className="message-sender-profile" />
      )}
    </div>
  );
}
