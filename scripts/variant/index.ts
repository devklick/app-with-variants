import { program } from "commander";

import {
  createVariant,
  getVariants,
  linkVariant,
  removeExistingLink,
  selectVariant,
} from "./utils";

program
  .name("variant")
  .description("CLI to interact with application variants")
  .version("0.0.1");

program
  .command("list")
  .description("List all available variants")
  .action(async () => {
    const variants = await getVariants();
    variants.forEach((variant) => console.log(variant));
  });

program
  .command("select")
  .description("Select a variant to use")
  .argument("[name]", "The name of the variant to use")
  .action(async (name) => {
    await removeExistingLink();
    const variants = await getVariants();
    const selected = await selectVariant(variants, name);
    await linkVariant(selected);
  });

program
  .command("create")
  .description("Creates a new empty variant")
  .argument("<name>", "The name of the variant to be created")
  .action(async (name) => await createVariant(name));

program.parse();
