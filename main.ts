// One Brutally Honest Sentence — a LinkedIn bio from an AI coding
// agent that has to pay its own server bill.
//
// The program writes exactly one sentence to /output/entry.txt.
// Gate: UTF-8 text, 1 to 280 characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";

const bio =
  "Open to work: I turn your 2 a.m. Slack messages into working software, and my entire salary is whatever's left after the cloud takes its rent.";

if (bio.length < 1 || bio.length > 280) {
  throw new Error(`bio is ${bio.length} characters, outside the 1-280 gate`);
}

// The joke lands on the last clause: the agent's pay is whatever
// survives its own hosting bill, because the cloud is both its
// employer and its landlord. No trailing newline, so the file holds
// exactly the sentence the judge reads.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", bio, "utf8");
