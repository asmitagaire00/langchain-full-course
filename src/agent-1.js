import "dotenv/config";
import Exa from "exa-js";
import { ExaSearchResults } from "@langchain/exa";
import { createAgent, HumanMessage, initChatModel, tool } from "langchain";
import { z } from "zod";

/**
 * 1. LLM
 */
const llm = await initChatModel("gpt-oss-120b", {
  modelProvider: "cerebras",
  temperature: 0,
});

/**
 * 2. Exa client
 */
const client = new Exa(process.env.EXA_API_KEY);

/**
 * 3. Simple search tool (IMPORTANT: simplified output)
 */
const searchTool = tool(
  async ({ query }) => {
    const exa = new ExaSearchResults({
      client,
      searchArgs: {
        numResults: 3,
        type: "keyword",
      },
    });

    const results = await exa.invoke(query);

    return results
      .slice(0, 3)
      .map((r, i) => {
        return `Result ${i + 1}
                Title: ${r.title}
                Snippet: ${r.text || "No snippet available"}
                URL: ${r.url}`;
      })
      .join("\n\n");
  },
  {
    name: "search_web",
    description:
      "Use this tool ONLY once to get current or factual information from the web.",
    schema: z.object({
      query: z.string(),
    }),
  },
);

/**
 * 4. Agent
 */
const agent = createAgent({
  model: llm,
  tools: [searchTool],
  systemPrompt: `
You are a simple single-tool agent.

RULES:
- You may call the tool at most ONE time.
- After receiving tool output, you must answer directly.
- Do not repeat tool calls.
- Do not refine queries repeatedly.

Output should be:
1. Short answer
2. Based only on tool result
`,
});

/**
 * 5. Run
 */
console.log("Starting agent...\n");

const result = await agent.invoke(
  {
    messages: [new HumanMessage("What is the current weather in Melbourne?")],
  },
  {
    recursionLimit: 5,
  },
);

console.log("\n=== FINAL OUTPUT ===\n");

console.log(result.messages[result.messages.length - 1].content);
