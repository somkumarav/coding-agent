import { Box, Text } from "ink";

export const TaskBar = () => {
	return (
		<Box paddingBottom={1}>
			<Text dimColor>esc or ctrl+c to quit</Text>
		</Box>
	);
};
