import Anthropic from "@anthropic-ai/sdk";
import type { ContentBlock, Message, Provider, StopReason } from "../types";

const toAnthropic = (messages: Message[]) => {
  return messages.map((message): Anthropic.MessageParam => {
    if (message.role == "user") {
      return { role: "user", content: message.content };
    }
    if (message.role == "assistant") {
      return {
        role: "assistant",
        content: message.content.map(
          (block): Anthropic.ContentBlockParam =>
            block.type == "text"
              ? { type: "text", text: block.text }
              : {
                  type: "tool_use",
                  id: block.id,
                  name: block.name,
                  input: block.arguments,
                },
        ),
      };
    }
    return {
      role: "user",
      content: [
        {
          type: "tool_result",
          tool_use_id: message.toolCallId,
          content: message.content,
          is_error: message.isError,
        },
      ],
    };
  });
};

export const createAnthropic = ({ apiKey }: { apiKey: string }): Provider => {
  const client = new Anthropic({ apiKey });
  return {
    name: "Anthropic",
    defaultModel: "claude-sonnet-5",
    async *stream({ messages, model, system, tools = [] }) {
      const stream = client.messages.stream({
        model,
        max_tokens: 70000,
        messages: toAnthropic(messages),
        system,
        tools: tools.map((tool) => ({
          name: tool.name,
          description: tool.description,
          input_schema: tool.parameters as Anthropic.Tool.InputSchema,
        })),
      });
      let contentBlock: ContentBlock[] = [];
      let json = "";
      for await (const event of stream) {
        console.dir(event, { depth: 10 });
        if (event.type == "content_block_start") {
          const block = event.content_block;
          if (block.type == "text") {
            contentBlock.push({ type: "text", text: "" });
          } else if (block.type == "tool_use") {
            contentBlock.push({
              id: block.id,
              type: "toolCall",
              name: block.name,
              arguments: {},
            });
            json = "";
          }
        } else if (event.type == "content_block_delta") {
          const latestContentBlock = contentBlock.at(-1);
          if (
            event.delta.type == "text_delta" &&
            latestContentBlock?.type == "text"
          ) {
            latestContentBlock.text += event.delta.text;
            yield { type: "text_delta", delta: event.delta.text };
          } else if (event.delta.type == "input_json_delta") {
            json += event.delta.partial_json;
          }
        } else if (event.type == "content_block_stop") {
          const latestContentBlock = contentBlock.at(-1);
          if (latestContentBlock?.type == "toolCall")
            latestContentBlock.arguments = json ? JSON.parse(json) : {};
        }
      }
      const final = await stream.finalMessage();
      const stopReason: StopReason =
        final.stop_reason === "tool_use"
          ? "toolUse"
          : final.stop_reason === "max_tokens"
            ? "length"
            : "stop";

      yield {
        type: "done",
        message: {
          role: "assistant",
          content: contentBlock,
          usage: {
            input: final.usage.input_tokens,
            output: final.usage.output_tokens,
          },
          stopReason,
        },
      };
    },
  };
};
