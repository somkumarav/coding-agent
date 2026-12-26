import { Box } from "ink";
import { Crab } from "./crab";

export const WelcomeShowCase = () => {
  return (
    <Box
      gap={3}
      flexGrow={1}
      paddingTop={1}
      paddingLeft={3}
      alignItems='flex-start'
    >
      <Crab />
    </Box>
  );
};
