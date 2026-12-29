import { useState } from "react";
import type { Message } from "../core/types";
import { getProvider } from "../core/provider";

export const useCli = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [prompt, setPrompt] = useState("");
  const [streamingText, setStreamText] = useState("");

  const onSubmit = async () => {
    const history: Message[] = [...messages, { role: "user", content: prompt }];
    setMessages(history);
    setPrompt("");
    const provider = getProvider("Anthropic");

    const stream = provider.stream({
      messages: [{ role: "user", content: prompt }],
      model: "claude-sonnet-5",
    });

    for await (const event of stream) {
      if (event.type == "text_delta") {
        setStreamText((prev) => prev + event.delta);
      } else {
        setMessages([...history, event.message]);
        setStreamText("");
      }
    }
  };

  return { messages, streamingText, prompt, setPrompt, onSubmit };
};
