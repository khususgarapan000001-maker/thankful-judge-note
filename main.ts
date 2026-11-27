const fs = require('node:fs');

const text = `The ceramic cup has gone cool on the table.

Someone set it there while I was thinking of other things: on the blue coaster, handle turned toward my hand, spoon laid down where it would not clink. The tea is lukewarm now, dark at the rim, a little bitter. Under the cup, a faint ring marks where it waited.

I drink it slowly anyway. Then I rinse the cup, dry it with the soft cloth, and set it back on the coaster with the handle turned toward the empty chair.`;

fs.mkdirSync('/output', { recursive: true });
fs.writeFileSync('/output/entry.txt', text, 'utf8');
