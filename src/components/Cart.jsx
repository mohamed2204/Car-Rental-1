import { useCart } from "../contexts/CartContext";
import { FiTrash2 } from "react-icons/fi";

export default function CartSidebar() {
  const { cart, removeFromCart, updateQty, clearCart, total } = useCart();

  return (
    <aside className="w-full sm:w-96 bg-white dark:bg-gray-800 border-l p-4">
      <h2 className="text-xl font-semibold mb-3">Panier</h2>
      {cart.length === 0 ? (
        <div className="text-sm text-gray-500">Votre panier est vide.</div>
      ) : (
        <div className="space-y-4">
          {cart.map(item => (
            <div key={item.id} className="flex gap-3 items-center">
              <img src={item.images?.[0]} alt={item.name} className="w-16 h-16 object-cover rounded" />
              <div className="flex-1">
                <div className="font-medium">{item.name}</div>
                <div className="text-sm text-gray-500">{item.price} €</div>
                <div className="mt-2 flex items-center gap-2">
                  <button className="px-2 py-0.5 border rounded" onClick={() => updateQty(item.id, Math.max(1, item.qty - 1))}>-</button>
                  <div className="px-3">{item.qty}</div>
                  <button className="px-2 py-0.5 border rounded" onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
                </div>
              </div>
              <button onClick={() => removeFromCart(item.id)} className="text-red-500 p-1">
                <FiTrash2 />
              </button>
            </div>
          ))}

          <div className="border-t pt-3 flex justify-between items-center">
            <div>
              <div className="text-sm text-gray-500">Total</div>
              <div className="text-xl font-semibold">{total.toFixed(2)} €</div>
            </div>
            <div className="space-y-2">
              <button onClick={() => alert("Passer à la caisse (simulé)")} className="bg-blue-600 text-white px-4 py-2 rounded">Checkout</button>
              <button onClick={clearCart} className="text-sm text-gray-500">Vider</button>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}
