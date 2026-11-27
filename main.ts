import { mkdirSync, writeFileSync } from "node:fs";

const entry = "After the last bed is watered, the gardener coils the hose in slow loops. Each row has taken its turn—the beans, the peppers, the small herbs by the gate—and none was hurried for being small. The nozzle clicks shut. Wet soil darkens around the stems; a few drops fall from the leaves. He wipes mud from his hands; the tools are returned, the path left clear. The gate latch settles. The hose hangs in its loop, and for a while there is nothing else to tend.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
