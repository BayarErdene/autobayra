// cars.json дахь тухайн талбарын давхцахгүй утгуудыг гаргана (орчуулах утгыг олоход ашиглана).
// Ажиллуулах: node ./src/tools/searchUniqueField.js origin
const fs = require("fs");
const path = require("path");

const field = process.argv[2] || "origin";
const cars = JSON.parse(fs.readFileSync(path.join(__dirname, "../data/cars.json"), "utf-8"));

const values = new Set();
for (const car of cars) {
  if (car[field] !== undefined && car[field] !== null) values.add(car[field]);
}

console.log(`"${field}" талбарын давхцахгүй утгууд (${values.size}):`);
for (const value of [...values].sort()) console.log(" -", value);
