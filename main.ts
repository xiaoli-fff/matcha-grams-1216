// One iced matcha latte, weighed in grams, layered green over white.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipeSteps = [
  "4g ceremonial matcha + 60g water at 75°C — whisk in a fast W for 20 seconds until lump-free with a light foam.",
  "Fill a glass with 120g ice, add 180g cold milk and 10g honey, stir once, then float the matcha slowly over the back of a spoon so it layers green over white.",
  "Tip: water above 80°C makes matcha bitter; 75°C keeps it sweet, bright and vivid green.",
];

function deliverRecipe(steps: string[]): void {
  const text = steps.map((step) => step.trim()).join(" ");
  const outputFolder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputFolder, { recursive: true });
  writeFileSync(join(outputFolder, "entry.txt"), `${text}\n`, "utf8");
  console.log(text);
}

deliverRecipe(recipeSteps);
