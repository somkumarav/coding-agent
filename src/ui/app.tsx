import { Box, useApp, useInput, useWindowSize } from "ink";
import { PromptBox } from "./components/prompt-box";
import { WelcomeShowCase } from "./components/welcome-showcase";
import { TaskBar } from "./components/task-bar";
import { MessageBox } from "./components/message-box";
import { useCli } from "../hook/useCli";

export default function App() {
  const { exit } = useApp();
  const { columns, rows } = useWindowSize();
  const { messages, streamingText, prompt, setPrompt, onSubmit } = useCli();

  useInput((_input, key) => {
    if (key.escape) exit();
  });

  return (
    <Box flexDirection='column' width={columns} height={rows}>
      <WelcomeShowCase />
      <MessageBox messages={messages} streamingText={streamingText} />
      <PromptBox prompt={prompt} setPrompt={setPrompt} onSubmit={onSubmit} />
      <TaskBar />
    </Box>
  );
}
