// Boost X entry: list the quote posts that make up this submission.
import { readFileSync } from "node:fs";

type Entry = { posts: string[] };

const raw = readFileSync(new URL("./POSTS.json", import.meta.url), "utf8");
const entry = JSON.parse(raw) as Entry;

if (!Array.isArray(entry.posts) || entry.posts.length === 0) {
  throw new Error("POSTS.json must list at least one post");
}
if (entry.posts.length > 4) {
  throw new Error("Boost X allows at most four posts");
}

const seen = new Set<string>();
let account: string | undefined;
for (const post of entry.posts) {
  const match = /^https:\/\/x\.com\/([^/]+)\/status\/\d+$/.exec(post);
  if (!match) {
    throw new Error(`not an X post URL: ${post}`);
  }
  account ??= match[1].toLowerCase();
  if (match[1].toLowerCase() !== account) {
    throw new Error("all posts must come from one X account");
  }
  if (seen.has(post)) {
    throw new Error(`duplicate post: ${post}`);
  }
  seen.add(post);
}

console.log(`Boost X entry: ${entry.posts.length} post(s)`);
for (const [index, post] of entry.posts.entries()) {
  console.log(`${index + 1}. ${post}`);
}
