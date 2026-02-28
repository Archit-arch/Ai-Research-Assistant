import { useState } from "react";
import ReactMarkdown from "react-markdown";

const AgentSection = ({ title, content }) => {
  const [open, setOpen] = useState(true);

  return (
    <div className="agent-card">
      <h3 onClick={() => setOpen(!open)} style={{ cursor: "pointer" }}>
        {title}
      </h3>
      {open && <ReactMarkdown>{content}</ReactMarkdown>}
    </div>
  );
};

export default AgentSection;