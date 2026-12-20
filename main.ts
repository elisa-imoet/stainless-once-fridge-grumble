// What the Fridge Grumbles at 2 AM — "Stainless Once"
// Gate: /output/entry.txt, UTF-8, 1 to 139 characters, one line.
// The fridge remembers being brushed
// stainless steel before the toddler, the gold magnets, and the framed photo.
import { mkdirSync, writeFileSync } from "node:fs";

const grumble =
  "Your toddler spelled POOP in gold alphabet magnets across my door. You framed the photo. I was brushed stainless steel once.";

if (grumble.length < 1 || grumble.length > 139) {
  throw new Error(
    `entry line is ${grumble.length} characters, outside the 1-139 gate`,
  );
}

const outputDir = "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, grumble + "\n", "utf8");
console.log(
  `wrote ${grumble.length}-character grumble to ${outputDir}/entry.txt`,
);
