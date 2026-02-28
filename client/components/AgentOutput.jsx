import AgentSection from "./AgentSection";

const AgentOutput = ({ data }) => (
  <div className="agent-output">
    <AgentSection title="Planner Agent" content={data.planner} />
    <AgentSection title="Research Agent" content={data.researcher} />
    <AgentSection title="Synthesizer Agent" content={data.synthesizer} />
  </div>
);

export default AgentOutput;