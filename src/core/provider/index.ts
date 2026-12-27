import type { Provider } from "../../types";
import { createAnthropic } from "./anthropic";

export const providers: Record<string, () => Provider> = {
  Anthropic: () => createAnthropic({ apiKey: process.env.ANTHROPIC_API_KEY! }),
};

export const getProvider = (name: string) => {
  const createProvider = providers[name];
  if (!createProvider) {
    throw new Error("Something went wrong");
  }
  return createProvider();
};
