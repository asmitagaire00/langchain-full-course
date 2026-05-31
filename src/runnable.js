import {
  RunnableSequence,
  RunnableLambda,
  RunnableParallel,
} from "@langchain/core/runnables";

const x = (x) => x.toString();

const runnable1 = RunnableLambda.from(x);

const runnable2 = RunnableLambda.from((x) => x.toUpperCase());
const runnable3 = RunnableLambda.from((x) => x.slice(0, 2));

const chain = runnable1.pipe(runnable2).pipe(runnable3);
const result = await chain.invoke("hello"); //executes runnable with a single input  and returns  a single output

console.log("result is:", result);

//core concepts:
//invoke(): executes runnable with a single input  and returns  a single output
//batch(): process a list of inputs efficiently, often in parallel, and returns a list of outputs
