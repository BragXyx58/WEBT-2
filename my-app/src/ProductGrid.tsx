import ProductCard from "./ProductCard";

const products = [
  {
    id: 1,
    title: "Чохол BMW iPhone 15 Pro Max 6.7” black hardcase...",
    price: "1 780 грн",
    img: "public/case.webp",
    hasIcon: true,
  },
  {
    id: 2,
    title: "Навушники Realme Buds Air 7 Pro (Glory Beige)",
    price: "3 449 грн",
    img: "public/headphones.webp",
    hasIcon: true,
  },
  {
    id: 3,
    title: "Смартфон Honor 90 8/256GB Black (UA)",
    price: "16 949 грн",
    img: "public/honor_90.webp",
    hasIcon: true,
  },
  {
   id: 4,
    title: "Ноутбук Xiaomi Redmi Book 16 2025 C5-220H 16/512GB...",
    price: "34 749 грн",
    img: "public/xiaomi.webp",
    hasIcon: true,
  },
  {
    id: 5,
    title: "Стайлер Dyson Airwrap i.d. HS08 Complete Long...",
    price: "24 199 грн",
    img: "public/dyson.webp",
    hasIcon: true,
  },
  {
    id: 6,
    title: "Ноутбук HP Victus 15-fb2724nw (B4MD6EA)",
    price: "27 899 грн",
    img: "public/hp.webp",
    hasIcon: true,
  },
];

function ProductGrid() {
  return (
    <div className="grid">
      {products.map((p) => (
        <ProductCard key={p.id} {...p} />
      ))}
    </div>
  );
}

export default ProductGrid;
