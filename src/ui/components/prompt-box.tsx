import { Box, Text } from "ink";
import TextInput from "ink-text-input";
import { useState } from "react";

export const PromptBox = () => {
	const [input, setInput] = useState("");

	return (
		<Box
			borderStyle="single"
			borderLeft={false}
			borderRight={false}
			borderColor="white"
			paddingX={1}
		>
			<Box flexShrink={0}>
				<Text color="greenBright">❯ </Text>
			</Box>
			<TextInput placeholder="Input here" value={input} onChange={setInput} />
		</Box>
	);
};
