// Entry program for the make.fun Boost X daily bounty (2026-12-30 round).
// The entry itself is the four X posts listed in POSTS.json; this program
// simply prints them so the submission is self-describing.
import { readFileSync } from "node:fs";

const data = JSON.parse(readFileSync(new URL("./POSTS.json", import.meta.url), "utf8")) as {
  posts: string[];
};

for (const post of data.posts) {
  console.log(post);
}
