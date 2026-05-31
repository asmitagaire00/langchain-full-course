import "dotenv/config";
import { HumanMessage, initChatModel, SystemMessage } from "langchain";
import * as z from "zod";

const llm = await initChatModel("gpt-oss-120b", {
  modelProvider: "cerebras",
  temperature: 0,
});

const animalSchema = z
  .object({
    animals: z.array(z.string().describe("List of wild animals")),
  })
  .describe("return a list of wild animals");

const booleanSchema = z
  .object({
    val: z.boolean().describe("true or false"),
  })
  .describe("return true or false");

//structure llm wrapper
const structuredLLM = await llm.withStructuredOutput(animalSchema);

const result = await structuredLLM.invoke([
  new HumanMessage("list 10 wild animals"),
]);

console.log(result);
