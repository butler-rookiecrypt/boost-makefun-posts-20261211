const { copyFile, mkdir, readFile } = require("node:fs/promises");
const { join } = require("node:path");

// Validate the bot's posts file before copying it into the output directory.
async function main() {
  const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const source = join(botDir, "POSTS.json");

  let contents;
  try {
    contents = await readFile(source, "utf8");
  } catch (error) {
    throw new Error(`Could not read ${source}: ${error.message}`);
  }

  let data;
  try {
    data = JSON.parse(contents);
  } catch {
    throw new Error(`${source} is not valid JSON`);
  }
  if (!data || !Array.isArray(data.posts) || !data.posts.every((post) => typeof post === "string")) {
    throw new Error(`${source} must contain a "posts" array of strings`);
  }
  if (!data.posts.every((post) => post.startsWith("https://x.com/"))) {
    throw new Error(`${source} contains a post address that does not start with https://x.com/`);
  }

  await mkdir(outputDir, { recursive: true });
  const destination = join(outputDir, "POSTS.json");
  await copyFile(source, destination);
  console.log(`Copied ${data.posts.length} post addresses to ${destination}`);
}

main().catch((error) => {
  // Report copy failures and return a nonzero exit status.
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});
