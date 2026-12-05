// Replace any URL below with your own photos.
const u = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=70`;
export const images = {
  hero: u("photo-1515886657613-9f3515b0c78f"),
  collections: [
    { title: "Streetwear", to: "/shop?category=Men", src: u("photo-1523381210434-271e8be1f52b") },
    { title: "Essentials", to: "/shop?category=Women", src: u("photo-1441986300917-64674bd600d8") },
    { title: "New Drops", to: "/shop?filter=new", src: u("photo-1556905055-8f358a7a47b2") },
  ],
  promo: [
    { title: "Up to 30% off", text: "Selected sale pieces", to: "/shop?filter=sale", src: u("photo-1503342217505-b0a15ec3261c") },
    { title: "Best Sellers", text: "Most loved this season", to: "/shop?filter=best", src: u("photo-1523381210434-271e8be1f52b") },
  ],
  story: u("photo-1441986300917-64674bd600d8"),
};
export const p = u;
