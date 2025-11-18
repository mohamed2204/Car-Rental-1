import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import ImageSlider from "../components/ImageSlider";
import SimilarProducts from "../components/SimilarProducts";
import { motion } from "framer-motion";
import { useCart } from "../contexts/CartContext";
import { createFlyImage } from "../utils/flyToCart";

export default function ProductDetails({ onOpenCart, cartBtnRef }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [all, setAll] = useState([]);
  const { addToCart } = useCart();

  useEffect(() => {
    fetch("/data/products.json").then(r => r.json()).then(data => {
      setAll(data);
      setProduct(data.find(p => p.id === parseInt(id)));
    });
  }, [id]);

  if (!product) return <div className="p-6">Chargement...</div>;

  const handleAdd = (product) => {
    try {
      const imgEl = document.querySelector(".product-main-img img");
      const fromRect = imgEl.getBoundingClientRect();
      const toRect = cartBtnRef.current.getBoundingClientRect();
      createFlyImage(imgEl.src, fromRect, toRect);
    } catch {}
    addToCart(product, 1);
    onOpenCart();
  };

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="p-6 max-w-6xl mx-auto">
      <Link to="/" className="text-sm text-blue-600 mb-4 inline-block">◀ Retour au catalogue</Link>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1 product-main-img">
          <ImageSlider images={product.images} />
        </div>

        <div className="md:col-span-2">
          <h1 className="text-2xl font-bold">{product.name}</h1>
          <div className="text-2xl text-green-600 font-semibold mt-2">{product.price} €</div>
          <div className="mt-4 text-sm text-gray-600 dark:text-gray-300">
            <div><strong>Catégorie:</strong> {product.category}</div>
            <div><strong>Marque:</strong> {product.brand}</div>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <button onClick={()=>handleAdd(product)} className="bg-blue-600 text-white px-4 py-2 rounded shadow">Ajouter au panier</button>
            <button className="px-4 py-2 border rounded">Favoris</button>
          </div>

          <div className="mt-6 prose dark:prose-invert">
            <h3>Description</h3>
            <p>{product.description ?? "Aucune description fournie pour ce produit."}</p>
          </div>

          <SimilarProducts current={product} products={all} />
        </div>
      </div>
    </motion.div>
  );
}
