import { Link } from "react-router-dom";

export default function SimilarProducts({ current, products = [] }) {
  if (!current) return null;

  const similar = products
    .filter(p => p.id !== current.id && (p.category === current.category || p.brand === current.brand))
    .slice(0, 4);

  if (similar.length === 0) return null;

  return (
    <div className="mt-8">
      <h3 className="text-lg font-semibold mb-3">Produits similaires</h3>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {similar.map(p => (
          <Link key={p.id} to={`/product/${p.id}`} className="block bg-white dark:bg-gray-800 p-2 rounded-md border hover:shadow-md transition">
            <img src={p.images?.[0]} alt={p.name} className="w-full h-28 object-cover rounded" />
            <div className="mt-2 text-sm">
              <div className="font-medium">{p.name}</div>
              <div className="text-blue-600">{p.price} €</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
