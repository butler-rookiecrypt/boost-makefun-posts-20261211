const { copyFile, mkdir } = require("node:fs/promises");
const { join } = require("node:path");

// Copy the bot's posts file into the requested output directory.
async function main() {
  const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

  await mkdir(outputDir, { recursive: true });
  await copyFile(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));
}

main().catch((error) => {
  // Report copy failures and return a nonzero exit status.
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});
