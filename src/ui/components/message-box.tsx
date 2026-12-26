import { Box, Text } from "ink";

export const MessageBox = () => {
	const messages = ["hello", "how are you"];
	return (
		<Box flexDirection="column">
			{messages.map((message) => (
				<Text>{message}</Text>
			))}
		</Box>
	);
};
