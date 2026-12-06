import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "2027: mortgage 11%, eggs repriced hourly, bank queue past the pawnshop — landlord wants rent in cash dollars by Friday or locks change.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
