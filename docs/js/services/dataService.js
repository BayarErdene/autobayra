import { DATA_MODE, DATA_URLS } from "../config.js";

// Нэг удаа татсан өгөгдлийг санах ойд (cache) хадгална: дахин дахин сүлжээгээр татахгүй.
const cache = new Map();

async function loadJson(name) {
  if (cache.has(name)) return cache.get(name);

  const url = DATA_URLS[DATA_MODE][name];
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Өгөгдөл ачаалж чадсангүй: ${url} (${response.status})`);
  }

  const data = await response.json();
  cache.set(name, data);
  return data;
}

export const getCars = () => loadJson("cars");
export const getShops = () => loadJson("shops");
export const getRentals = () => loadJson("rentals");
