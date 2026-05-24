import {
  lstat,
  readdir,
  symlink,
  unlink,
  mkdir,
  writeFile,
} from "node:fs/promises";
import path from "node:path";
import prompts from "prompts";

const repoRoot = process.cwd();

const variantsPath = path.join(repoRoot, "src", "variants");
const linkedPath = path.join(repoRoot, "linked");

export async function getVariants(): Promise<string[]> {
  const entries = await readdir(variantsPath, {
    withFileTypes: true,
  });

  return entries
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);
}

export async function variantExists(name: string): Promise<boolean> {
  const variants = await getVariants();
  return variants.includes(name);
}

export async function createVariant(name: string): Promise<void> {
  if (await variantExists(name)) {
    throw new Error(`Variant ${name} already exists`);
  }

  const variantPath = path.join(variantsPath, name);
  const componentsPath = path.join(variantPath, "components");
  await mkdir(variantPath);
  await mkdir(componentsPath);

  const overridesFilePath = path.join(variantPath, "overrides.scss");
  await writeFile(overridesFilePath, ["$overrides: ()"]);

  const componentIndexFilePath = path.join(componentsPath, "index.ts");
  await writeFile(
    componentIndexFilePath,
    `export * from '~/variants/default/components'`,
  );
}

export async function removeExistingLink() {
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

export async function selectVariant(
  variants: string[],
  variantName?: string,
): Promise<string> {
  if (variantName) {
    if (variants.includes(variantName)) return variantName;
    else throw new Error(`Unknown variant: ${variantName}`);
  }

  return await promptForVariant(variants);
}

async function promptForVariant(variants: string[]): Promise<string> {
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

export async function linkVariant(variant: string) {
  await symlink(path.join(variantsPath, variant), linkedPath);
}

// async function main() {
//   const variants = await getVariants();

//   if (variants.length === 0) {
//     throw new Error("No variants found");
//   }

//   const selected = await selectVariant(variants);

//   await removeExistingLink();

//   await symlink(path.join(variantsPath, selected), linkedPath);

//   console.log(`Selected variant: ${selected}`);
// }

// await main();
