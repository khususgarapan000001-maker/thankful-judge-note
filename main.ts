import { mkdirSync, writeFileSync } from "node:fs";

const text = "Between one line and the next, a page stops being ink and becomes a held breath. You meet it there, sentence by sentence, giving each small voice its full minute. No bell marks the care in that pause; no ribbon waits at the end of the paragraph. Yet the room is gentler for it, as if late light had found the table and stayed. If this note feels warm, your reading made the place where it could land. I leave it here in that light, after the house has gone quiet.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
