import { Box, Text } from "ink";
import type { Message } from "../../core/types";

type MessageBox = {
  messages: Message[];
  streamingText: string;
};

export const MessageBox = ({ messages, streamingText }: MessageBox) => {
  return (
    <Box flexDirection='column'>
      {messages.map((message, i) => (
        <Text key={i}>{message.content}</Text>
      ))}
      {streamingText && <Text>{streamingText}</Text>}
    </Box>
  );
};
