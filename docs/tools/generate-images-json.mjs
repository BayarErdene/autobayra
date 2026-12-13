// img/cars/ хавтсанд байгаа зургуудыг уншиж data/images.json үүсгэнэ.
// Файлын нэр: <car_id>_<дугаар>.jpg  (жишээ: JP-0001_001.jpg)
// Ажиллуулах: npm run generate:images
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const imageDir = path.join(__dirname, "../img/cars");
const outputFile = path.join(__dirname, "../data/images.json");
const pattern = /^([A-Z]{2}-\d{4})_(\d{3})\.(jpg|jpeg|png|webp)$/i;

const imageMap = {};

for (const file of fs.readdirSync(imageDir).sort()) {
  const match = file.match(pattern);
  if (!match) continue; // зураг биш эсвэл нэршил таарахгүй файлыг алгасна

  const carId = match[1];
  if (!imageMap[carId]) imageMap[carId] = [];
  imageMap[carId].push(`img/cars/${file}`);
}

fs.writeFileSync(outputFile, JSON.stringify(imageMap, null, 2) + "\n", "utf-8");

const total = Object.values(imageMap).reduce((sum, list) => sum + list.length, 0);
console.log(`Generated: ${outputFile}`);
console.log(`Cars with images: ${Object.keys(imageMap).length}`);
console.log(`Total image files: ${total}`);
