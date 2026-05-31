import "dotenv/config";
import { HumanMessage, initChatModel, SystemMessage } from "langchain";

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

//calling an async to llm interface, llm.invoke sends request to large language model(passing directly to llm)
const aiMessage = await llm.invoke([
  new SystemMessage(`You're a helpful assistant respond the user only in English
        RULES
        - if the user provide or input a message which is not in English language,
          say eg: sorry I don't understand this language`),

  new HumanMessage("return an array of items in javascript, eg: potatoes"),
]);

console.log("aiMessage", aiMessage?.content);
