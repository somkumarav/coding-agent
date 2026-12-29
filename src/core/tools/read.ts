import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import type { Tool } from "../types";

export const ReadTool: Tool = {
  name: "readFile",
  description: "Read a text file and returns its contents",
  parameters: {
    type: "object",
    properties: {
      relativePath: {
        type: "string",
        description:
          "Path to the file, relative to the present working directory",
      },
    },
    required: ["relativePath"],
  },
  async execute(toolArguments) {
    return readFile(
      resolve(process.cwd(), String(toolArguments.relativePath)),
      "utf8",
    );
  },
};
