import React from "react";
import { Link } from "react-router-dom";

export default function Home({ addToCart }) {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Catalogue</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((id) => (
          <div key={id} className="border rounded p-3">
            <Link to={`/product/${id}`}>
              <img
                src="https://via.placeholder.com/200"
                alt=""
                className="w-full rounded"
              />
            </Link>
            <h2 className="mt-2 font-semibold">Produit {id}</h2>
            <button
              className="mt-2 px-3 py-1 bg-blue-600 text-white rounded"
              onClick={() => addToCart({ id, name: `Produit ${id}`, price: 99 })}
            >
              Ajouter au panier
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
