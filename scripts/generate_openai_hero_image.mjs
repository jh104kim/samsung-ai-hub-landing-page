import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const apiKey = process.env.OPENAI_API_KEY;

if (!apiKey) {
  console.error("OPENAI_API_KEY is required.");
  process.exit(1);
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const outDir = path.resolve(__dirname, "../public/assets/generated");
const outFile = path.join(outDir, "hero-samsung-stage.png");

const prompt = [
  "Create a photorealistic product hero image for a premium Samsung compressor AI landing page.",
  "Show one Samsung-style digital inverter scroll compressor as the main subject and one Samsung-style washer direct drive motor as the secondary subject.",
  "The compressor should dominate the frame, angled like a real studio product photo, metallic industrial finish, clean reflections, high-end HVAC catalog feel.",
  "Place the washer motor to the right or slightly behind it, balanced but smaller, also realistic and metallic.",
  "Use a bright white-to-soft-warm-gray seamless studio background, no lifestyle scene, no people, no UI mockup, no cartoon look.",
  "Composition should feel like a real product shoot for Samsung business marketing, minimal, spacious, premium, sharp details.",
  "Do not add extra text except a subtle Samsung-style product branding treatment if the model can render it naturally.",
  "Aspect ratio should fit a wide website hero image and look credible as a real photograph."
].join(" ");

const response = await fetch("https://api.openai.com/v1/images/generations", {
  method: "POST",
  headers: {
    Authorization: `Bearer ${apiKey}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    model: "gpt-image-1",
    size: "1536x1024",
    quality: "high",
    background: "opaque",
    output_format: "png",
    prompt,
  }),
});

if (!response.ok) {
  const text = await response.text();
  console.error(`Image generation failed: ${response.status}`);
  console.error(text);
  process.exit(1);
}

const json = await response.json();
const imageBase64 = json?.data?.[0]?.b64_json;

if (!imageBase64) {
  console.error("No image payload returned.");
  process.exit(1);
}

await mkdir(outDir, { recursive: true });
await writeFile(outFile, Buffer.from(imageBase64, "base64"));

console.log(`Saved ${outFile}`);
