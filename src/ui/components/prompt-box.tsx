import { Box, Text } from "ink";
import TextInput from "ink-text-input";

type PromptBox = {
  prompt: string;
  setPrompt: React.Dispatch<React.SetStateAction<string>>;
  onSubmit: () => void;
};

export const PromptBox = ({ prompt, setPrompt, onSubmit }: PromptBox) => {
  return (
    <Box
      borderStyle='single'
      borderLeft={false}
      borderRight={false}
      borderColor='white'
      paddingX={1}
    >
      <Box flexShrink={0}>
        <Text color='greenBright'>❯ </Text>
      </Box>
      <TextInput
        onSubmit={onSubmit}
        placeholder='Input here'
        value={prompt}
        onChange={setPrompt}
      />
    </Box>
  );
};
