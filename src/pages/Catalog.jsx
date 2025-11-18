import { useEffect, useMemo, useRef, useState } from "react";
import ProductCard from "../components/ProductCard";
import { createFlyImage } from "../utils/flyToCart";
import { useCart } from "../contexts/CartContext";
import { FiShoppingCart } from "react-icons/fi";

export default function Catalog({ onOpenCart }) {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [brand, setBrand] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("");
  const [page, setPage] = useState(1);
  const perPage = 8;
  const { addToCart } = useCart();
  const cartBtnRef = useRef();

  useEffect(() => {
    fetch("/data/products.json").then(r => r.json()).then(setProducts);
  }, []);

  const categories = useMemo(() => [...new Set(products.map(p => p.category))], [products]);
  const brands = useMemo(() => [...new Set(products.map(p => p.brand))], [products]);

  const filtered = products.filter(p => {
    if (search && !p.name.toLowerCase().includes(search.toLowerCase())) return false;
    if (category && p.category !== category) return false;
    if (brand && p.brand !== brand) return false;
    if (minPrice && p.price < parseFloat(minPrice)) return false;
    if (maxPrice && p.price > parseFloat(maxPrice)) return false;
    return true;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sort === "price-asc") return a.price - b.price;
    if (sort === "price-desc") return b.price - a.price;
    if (sort === "name-asc") return a.name.localeCompare(b.name);
    if (sort === "name-desc") return b.name.localeCompare(a.name);
    return 0;
  });

  const totalPages = Math.max(1, Math.ceil(sorted.length / perPage));
  const pageItems = sorted.slice((page-1)*perPage, page*perPage);

  const handleAdd = (product, e) => {
    try {
      const imgEl = e.currentTarget.closest("div").querySelector("img");
      const fromRect = imgEl.getBoundingClientRect();
      const toRect = cartBtnRef.current.getBoundingClientRect();
      createFlyImage(imgEl.src, fromRect, toRect);
    } catch { /* empty */ }
    addToCart(product, 1);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <div className="flex gap-3 items-center">
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Rechercher..." className="px-3 py-2 border rounded w-64" />
          <select value={category} onChange={e=>setCategory(e.target.value)} className="px-3 py-2 border rounded">
            <option value="">Toutes catégories</option>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <select value={brand} onChange={e=>setBrand(e.target.value)} className="px-3 py-2 border rounded">
            <option value="">Toutes marques</option>
            {brands.map(b => <option key={b} value={b}>{b}</option>)}
          </select>
        </div>

        <div className="flex items-center gap-3">
          <select value={sort} onChange={e=>setSort(e.target.value)} className="px-3 py-2 border rounded">
            <option value="">Trier</option>
            <option value="price-asc">Prix ↑</option>
            <option value="price-desc">Prix ↓</option>
            <option value="name-asc">Nom A→Z</option>
            <option value="name-desc">Nom Z→A</option>
          </select>

          <button ref={cartBtnRef} onClick={onOpenCart} className="bg-blue-600 text-white px-3 py-2 rounded flex items-center gap-2">
            <FiShoppingCart /> Panier
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {pageItems.map(p => <ProductCard key={p.id} product={p} onAdd={handleAdd} />)}
      </div>

      <div className="flex justify-between items-center mt-6">
        <div className="text-sm text-gray-500">Page {page} / {totalPages}</div>
        <div className="flex gap-2">
          <button onClick={()=>setPage(s => Math.max(1,s-1))} className="px-3 py-1 border rounded">Prev</button>
          <button onClick={()=>setPage(s => Math.min(totalPages,s+1))} className="px-3 py-1 border rounded">Next</button>
        </div>
      </div>
    </div>
  );
}
