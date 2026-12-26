import { Box, Text } from "ink";

// One still frame of the crab from https://github.com/DesignerStephen1/ascii-animals
// MIT License. Copyright (c) 2026 drewdi, Copyright (c) 2026 Stephen Zhang

const ART = [
  "      =+,   '*=",
  "     +*  ● ●  =+",
  "      `*=@=+%+'",
  "\\\\\\/-,#*++;;%=@'-----",
  " -\\\\--=**=*++*=//--\\",
];

// Same shape as ART: each letter picks the style of the character in that spot.
const STYLE_MAP = [
  "      bb1   1bb",
  "     bb  e e  bb",
  "      1ccdccdc1",
  "111111dcaaaadcd111111",
  " 11111ccccccccc11111",
];

const STYLES: Record<string, { color: string; backgroundColor?: string }> = {
  a: { color: "#613726", backgroundColor: "#e7835c" }, // pale centre of the shell
  b: { color: "#592718", backgroundColor: "#d45b38" }, // claws
  c: { color: "#552216", backgroundColor: "#cb5234" }, // shell
  d: { color: "#ff6c54", backgroundColor: "#8b2e20" }, // dark flecks
  e: { color: "#fffcf6", backgroundColor: "#0e0a0a" }, // eyes
  1: { color: "#a64229" }, // legs and soft edges
};

const WIDTH = 21;

// Split a row into runs of characters that share a style.
function toRuns(row: string, styles: string) {
  const runs: { text: string; style: string }[] = [];
  for (let i = 0; i < row.length; i++) {
    const style = styles[i] ?? " ";
    const last = runs.at(-1);
    if (last?.style === style) last.text += row[i];
    else runs.push({ text: row[i] ?? "", style });
  }
  return runs;
}

const ROWS = ART.map((row, y) => toRuns(row, STYLE_MAP[y] ?? ""));

export const Crab = () => {
  return (
    <Box flexDirection='column' flexShrink={0} width={WIDTH}>
      {ROWS.map((runs, y) => (
        <Text key={y} wrap='truncate'>
          {runs.map((run, x) => (
            <Text key={x} {...STYLES[run.style]}>
              {run.text}
            </Text>
          ))}
        </Text>
      ))}
    </Box>
  );
};
