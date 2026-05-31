import "dotenv/config";
import { HumanMessage, initChatModel } from "langchain";

const llm = await initChatModel("gpt-oss-120b", {
  modelProvider: "cerebras",
  temperature: 0,
});

// const llm = new ChatCerebras({
//   model: "gpt-oss-120b",
//   temperature: 0,
//   maxToken: undefined,
//   maxRetries: 2,
//   apiKey: process.env.CEREBRAS_API_KEY,
// });

const messages = [
  { role: "ai", content: "Hello! How can I help you today?" },
  { role: "user", content: "what is javascript?" },
];

const result = await llm.invoke([
  new AIMessage("Hello! How can I help you today?"),
  new HumanMessage("what is javascript?"),
]);
console.log("result", result?.content);
