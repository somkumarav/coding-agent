import { Box, Text, useApp, useInput, useWindowSize } from "ink";
import { PromptBox } from "./components/prompt-box";
import { WelcomeShowCase } from "./components/welcome-showcase";
import { TaskBar } from "./components/task-bar";
import { MessageBox } from "./components/message-box";

export default function App() {
  const { exit } = useApp();
  const { columns, rows } = useWindowSize();

  useInput((_input, key) => {
    if (key.escape) exit();
  });

  return (
    <Box flexDirection='column' width={columns} height={rows}>
      <WelcomeShowCase />
      <MessageBox />
      <PromptBox />
      <TaskBar />
    </Box>
  );
}
