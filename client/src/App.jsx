import { useState } from "react";
import Header from "../components/Header";
import ChatInput from "../components/ChatInput";
import FileUpload from "../components/FileUpload";
import AgentOutput from "../components/AgentOutput";
import Loader from "../components/Loader";
import { generateReport } from "../services/api";
import "./styles.css";

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async (topic) => {
    setLoading(true);
    setData(null);

    try {
      const response = await generateReport(topic);
      setData(response);
    } catch (err) {
      alert("Generation failed");
    }

    setLoading(false);
  };

  return (
    <div className="app">
      <Header />
      <FileUpload />
      <ChatInput onGenerate={handleGenerate} />
      {loading && <Loader />}
      {data && <AgentOutput data={data} />}
    </div>
  );
}

export default App;