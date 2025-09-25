#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const sharp = require("sharp");
const prompts = require("prompts");

// Input and output directories
const inputDir = path.join(__dirname, "images");
const outputDir = path.join(__dirname, "output");

// Create output folder if not exists
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir);
}

(async () => {
  try {
    // Ask user for resizing and compression options
    const answers = await prompts([
      {
        type: "number",
        name: "width",
        message: "Enter output width (px, leave empty to auto):",
        initial: null
      },
      {
        type: "number",
        name: "height",
        message: "Enter output height (px, leave empty to auto):",
        initial: null
      },
      {
        type: "select",
        name: "quality",
        message: "Choose compression quality:",
        choices: [
          { title: "High (90%)", value: 90 },
          { title: "Medium (75%)", value: 75 },
          { title: "Low (50%)", value: 50 }
        ],
        initial: 1
      },
      {
        type: "select",
        name: "format",
        message: "Choose output format:",
        choices: [
          { title: "jpeg", value: "jpeg" },
          { title: "png", value: "png" },
          { title: "webp", value: "webp" }
        ],
        initial: 0
      }
    ]);

    const { width, height, quality, format } = answers;
    const resizeOptions = {};
    if (width) resizeOptions.width = parseInt(width);
    if (height) resizeOptions.height = parseInt(height);

    // Get all files in input directory
    const files = fs.readdirSync(inputDir).filter(file =>
      /\.(jpe?g|png|webp|tiff|gif)$/i.test(file)
    );

    if (files.length === 0) {
      console.log("❌ No image files found in 'images' folder.");
      return;
    }

    console.log(`\n⚡ Processing ${files.length} images...\n`);

    for (const file of files) {
      const inputPath = path.join(inputDir, file);
      const outputPath = path.join(outputDir, `${path.parse(file).name}.${format}`);

      try {
        let pipeline = sharp(inputPath);

        if (Object.keys(resizeOptions).length > 0) {
          pipeline = pipeline.resize(resizeOptions);
        }

        if (format === "jpeg") {
          pipeline = pipeline.jpeg({ quality, mozjpeg: true });
        } else if (format === "png") {
          pipeline = pipeline.png({ quality, compressionLevel: 9 });
        } else if (format === "webp") {
          pipeline = pipeline.webp({ quality });
        }

        await pipeline.toFile(outputPath);
        console.log(`✅ Saved: ${outputPath}`);
      } catch (err) {
        console.error(`❌ Error processing ${file}:`, err.message);
      }
    }

    console.log(`\n🎉 Done! Optimized images saved to 'output/' folder.\n`);
  } catch (err) {
    console.error("❌ Something went wrong:", err);
  }
})();
