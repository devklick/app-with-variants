import { lstat, readdir, symlink, unlink } from "node:fs/promises";
import path from "node:path";
import prompts from "prompts";

const repoRoot = process.cwd();

const variantsPath = path.join(repoRoot, "src", "variants");
const linkedPath = path.join(repoRoot, "linked");

async function getVariants(): Promise<string[]> {
  const entries = await readdir(variantsPath, {
    withFileTypes: true,
  });

  return entries
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);
}

async function removeExistingLink() {
  try {
    const stat = await lstat(linkedPath);

    if (!stat.isSymbolicLink()) {
      throw new Error(`${linkedPath} exists but is not a symlink`);
    }

    await unlink(linkedPath);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (err: any) {
    if (err.code !== "ENOENT") {
      throw err;
    }
  }
}

async function selectVariant(variants: string[]): Promise<string> {
  const { variant } = await prompts({
    type: "select",
    name: "variant",
    message: "Select variant",
    choices: variants.map((v) => ({
      title: v,
      value: v,
    })),
  });

  if (!variant) {
    process.exit(0);
  }

  return variant;
}

async function main() {
  const variants = await getVariants();

  if (variants.length === 0) {
    throw new Error("No variants found");
  }

  const selected = await selectVariant(variants);

  await removeExistingLink();

  await symlink(path.join(variantsPath, selected), linkedPath);

  console.log(`Selected variant: ${selected}`);
}

await main();
