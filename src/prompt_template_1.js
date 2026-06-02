import { ChatPromptTemplate, PromptTemplate } from "@langchain/core/prompts";
import "dotenv/config";
import { HumanMessage, initChatModel, SystemMessage } from "langchain";

const llm = await initChatModel("gpt-oss-120b", {
  modelProvider: "cerebras",
  temperature: 0,
});

const prompt = ChatPromptTemplate.fromMessages([
  [
    "system",
    `Summarize this chat history provided here.
        
        here's the chat history {chatHistory}
        `,
  ],
]);

const prompt1 = PromptTemplate.fromTemplate(
  "system",
  `Summarize this chat history provided here.
        
        here's the chat history {chatHistory}
        `,
);

const chain = prompt1.pipe(llm);

const result = await chain.invoke({
  chatHistory: "user:hello, ai: how can I help you today?",
});

console.log("result", result);
