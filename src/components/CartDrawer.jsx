import { motion } from "framer-motion";
import { useCart } from "../contexts/CartContext";
import { FiShoppingCart, FiX, FiTrash2 } from "react-icons/fi";

export default function CartDrawer({ open, onClose }) {
  const { cart, removeFromCart, updateQty, clearCart, total } = useCart();

  return (
    <motion.div initial={{ x: "100%" }} animate={{ x: open ? 0 : "100%" }} transition={{ type: "spring" }}
      className="fixed right-0 top-0 h-full w-full sm:w-96 bg-white dark:bg-gray-800 shadow-lg z-50">
      <div className="p-4 border-b flex items-center justify-between">
        <div className="flex items-center gap-3">
          <FiShoppingCart /> <h2 className="font-semibold">Panier</h2>
        </div>
        <button onClick={onClose} className="p-2"><FiX /></button>
      </div>

      <div className="p-4 overflow-auto h-[calc(100%-120px)]">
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
                <button onClick={() => removeFromCart(item.id)} className="text-red-500 p-1"><FiTrash2 /></button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="p-4 border-t">
        <div className="flex justify-between items-center mb-3">
          <div className="text-sm text-gray-500">Total</div>
          <div className="text-lg font-semibold">{total.toFixed(2)} €</div>
        </div>

        <div className="flex gap-2">
          <button onClick={() => alert("Checkout simulé")} className="flex-1 bg-blue-600 text-white py-2 rounded">Checkout</button>
          <button onClick={clearCart} className="px-3 py-2 border rounded">Vider</button>
        </div>
      </div>
    </motion.div>
  );
}
