import "dotenv/config";
import { ChatFireworks } from "@langchain/community/chat_models/fireworks"; //model provider
import { ChatCerebras } from "langchain/cerebras"; // model provider
import { AIMessage, HumanMessage, SystemMessage } from "langchain"; // message types

import { initChatModel } from "langchain";

const model = await initChatModel("chatcerebras:llama-3.3-70b");

const llm = new ChatCerebras({
  model: "llama-3.3-70b",
  temperature: 0,
  maxTokens: undefined,
  maxRetries: 2,
  apiKey: process.env.CEREBRAS_API_KEY,
});

const result = await llm.invoke("hello");

console.log("result is :", result);
