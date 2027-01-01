import { randomUUID } from "node:crypto";
import { EventType, type Emit } from "@shared/events";
import { SYSTEM_PROMPT } from "./system-prompt";
import { streamText, type ModelMessage } from "ai";
import { model } from "./model";
import { tools } from "./tools";

// This is the seam the whole course lives in.
//
// Right now it is a STUB: it announces a workflow, logs that nothing is wired
// up yet, and finishes. The starter app runs end-to-end (browser → socket →
// server → bus → browser) with this hole in the middle.
//
// In LESSON 1 you replace the body with the brittle agent loop:
//   - call the model (streamText) with the task as the prompt
//   - stream tokens out as `model.delta` events
//   - when the model asks for a tool, run it and emit `tool.requested` /
//     `tool.completed`, then feed the result back to the model
//   - repeat until the model stops asking for tools
//
// Then you spend the rest of the day discovering everything this naive loop
// gets wrong in production, and building the harness that fixes it.

const MAX_STEPS = 10;

export async function runAgent(opts: { input: string; emit: Emit }): Promise<void> {
  const { input, emit } = opts;
  const workflowId = randomUUID();

  emit({ type: EventType.WorkflowStarted, workflowId, input });

  const messages: ModelMessage[] = [
    {
      role: "system",
      content: SYSTEM_PROMPT,
    },
    {
      role: "user",
      content: input,
    },
  ];

  let step = 0;
  while (step < MAX_STEPS) {
    const response = await streamText({
      model,
      messages,
      tools,
    });

    for await (const chunk of response.fullStream) {
      switch (chunk.type) {
        case "text-delta":
          emit({ type: EventType.ModelDelta, workflowId, text: chunk.text });
          break;
        case "tool-call":
          emit({ type: EventType.ToolRequested, workflowId, toolCallId: chunk.toolCallId, name: chunk.toolName, args: chunk.input });
          break;
        case "tool-result":
          emit({ type: EventType.ToolCompleted, workflowId, toolCallId: chunk.toolCallId, result: chunk.output });
          break;
        case "error":
          emit({ type: EventType.WorkflowFailed, workflowId, error: String(chunk.error) });
          break;
      }
    }
  }

  emit({
    type: EventType.Log,
    workflowId,
    level: "warn",
    message:
      "No agent yet. You build the brittle agent loop in Lesson 1 (harness/runtime.ts).",
  });

  emit({ type: EventType.WorkflowCompleted, workflowId, output: "(no agent implemented yet)" });
}
