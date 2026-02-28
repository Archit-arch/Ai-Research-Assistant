import { useState } from "react";

const ChatInput = ({ onGenerate }) => {
  const [topic, setTopic] = useState("");

  return (
    <div className="chat-input">
      <input
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
        placeholder="Enter your research topic..."
      />
      <button onClick={() => onGenerate(topic)}>
        Generate
      </button>
    </div>
  );
};

export default ChatInput;