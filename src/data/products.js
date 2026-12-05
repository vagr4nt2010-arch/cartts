import { p } from "../config/images.js";
const S = ["S", "M", "L", "XL"];
export const products = [
  { id: "oversized-tee", name: "Oversized Tee", category: "Men", price: 1299, salePrice: null, description: "Heavyweight cotton tee with a relaxed, boxy fit.", sizes: S, colors: ["Black", "White"], stock: 25, isNew: true, isBest: true, images: [p("photo-1503342217505-b0a15ec3261c")] },
  { id: "classic-hoodie", name: "Classic Hoodie", category: "Men", price: 2499, salePrice: 1999, description: "Soft fleece hoodie with a clean silhouette.", sizes: S, colors: ["Black", "Gray"], stock: 12, isNew: false, isBest: true, images: [p("photo-1556905055-8f358a7a47b2")] },
  { id: "street-jacket", name: "Street Jacket", category: "Men", price: 3999, salePrice: null, description: "Lightweight everyday jacket built for the city.", sizes: S, colors: ["Black"], stock: 8, isNew: true, isBest: false, images: [p("photo-1523381210434-271e8be1f52b")] },
  { id: "cargo-pants", name: "Cargo Pants", category: "Men", price: 2199, salePrice: null, description: "Utility pockets, tapered leg, durable twill.", sizes: S, colors: ["Black", "Olive"], stock: 3, isNew: false, isBest: false, images: [p("photo-1441986300917-64674bd600d8")] },
  { id: "everyday-top", name: "Everyday Top", category: "Women", price: 999, salePrice: 799, description: "Minimal fitted top for any outfit.", sizes: S, colors: ["White", "Black"], stock: 30, isNew: true, isBest: true, images: [p("photo-1515886657613-9f3515b0c78f")] },
  { id: "relaxed-set", name: "Relaxed Set", category: "Women", price: 2899, salePrice: null, description: "Matching top and bottoms in soft jersey.", sizes: S, colors: ["Gray", "Black"], stock: 10, isNew: true, isBest: false, images: [p("photo-1556905055-8f358a7a47b2")] },
  { id: "bomber", name: "Cropped Bomber", category: "Women", price: 3499, salePrice: 2799, description: "Cropped bomber with ribbed trims.", sizes: S, colors: ["Black"], stock: 6, isNew: false, isBest: true, images: [p("photo-1523381210434-271e8be1f52b")] },
  { id: "wide-pants", name: "Wide Leg Pants", category: "Women", price: 1899, salePrice: null, description: "High-rise, wide leg, drapey fabric.", sizes: S, colors: ["Black", "Gray"], stock: 0, isNew: false, isBest: false, images: [p("photo-1441986300917-64674bd600d8")] },
];
export const peso = (n) => "₱" + Number(n).toLocaleString("en-PH");
export const priceOf = (x) => x.salePrice ?? x.price;
