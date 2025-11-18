// src/components/CartDrawer.jsx
import {
  Drawer,
  Box,
  Typography,
  IconButton,
  Divider,
  Button,
} from "@mui/material";

import { Add, Remove, Delete } from "@mui/icons-material";

export default function CartDrawer({ open, onClose, cart, updateQty, removeItem }) {
  const total = cart.reduce((sum, p) => sum + p.price * p.qty, 0);

  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Box width={350} p={2} display="flex" flexDirection="column" height="100%">
        <Typography variant="h5" gutterBottom>
          Panier
        </Typography>

        <Divider />

        {/* Liste */}
        <Box flexGrow={1} overflow="auto" mt={2}>
          {cart.length === 0 && (
            <Typography color="text.secondary">Votre panier est vide.</Typography>
          )}

          {cart.map((item) => (
            <Box
              key={item.id}
              display="flex"
              justifyContent="space-between"
              mb={2}
              alignItems="center"
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                style={{
                  width: 60,
                  height: 60,
                  objectFit: "cover",
                  borderRadius: 8,
                }}
              />

              {/* Titre + qty */}
              <Box flexGrow={1} mx={1}>
                <Typography variant="subtitle1" noWrap>
                  {item.title}
                </Typography>
                <Typography variant="body2" color="primary">
                  {item.price} MAD
                </Typography>

                {/* Quantité */}
                <Box display="flex" alignItems="center" mt={1}>
                  <IconButton
                    size="small"
                    onClick={() => updateQty(item.id, item.qty - 1)}
                  >
                    <Remove />
                  </IconButton>

                  <Typography mx={1}>{item.qty}</Typography>

                  <IconButton
                    size="small"
                    onClick={() => updateQty(item.id, item.qty + 1)}
                  >
                    <Add />
                  </IconButton>
                </Box>
              </Box>

              {/* Supprimer */}
              <IconButton onClick={() => removeItem(item.id)}>
                <Delete />
              </IconButton>
            </Box>
          ))}
        </Box>

        <Divider />

        {/* Total */}
        <Box mt={2}>
          <Typography variant="h6">Total : {total} MAD</Typography>
          <Button
            fullWidth
            variant="contained"
            sx={{ mt: 2 }}
            disabled={cart.length === 0}
          >
            Commander
          </Button>
        </Box>
      </Box>
    </Drawer>
  );
}

// import { motion } from "framer-motion";
// import { useCart } from "../contexts/CartContext";
// import { FiShoppingCart, FiX, FiTrash2 } from "react-icons/fi";

// export default function CartDrawer({ open, onClose }) {
//   const { cart, removeFromCart, updateQty, clearCart, total } = useCart();

//   return (
//     <motion.div initial={{ x: "100%" }} animate={{ x: open ? 0 : "100%" }} transition={{ type: "spring" }}
//       className="fixed right-0 top-0 h-full w-full sm:w-96 bg-white dark:bg-gray-800 shadow-lg z-50">
//       <div className="p-4 border-b flex items-center justify-between">
//         <div className="flex items-center gap-3">
//           <FiShoppingCart /> <h2 className="font-semibold">Panier</h2>
//         </div>
//         <button onClick={onClose} className="p-2"><FiX /></button>
//       </div>

//       <div className="p-4 overflow-auto h-[calc(100%-120px)]">
//         {cart.length === 0 ? (
//           <div className="text-sm text-gray-500">Votre panier est vide.</div>
//         ) : (
//           <div className="space-y-4">
//             {cart.map(item => (
//               <div key={item.id} className="flex gap-3 items-center">
//                 <img src={item.images?.[0]} alt={item.name} className="w-16 h-16 object-cover rounded" />
//                 <div className="flex-1">
//                   <div className="font-medium">{item.name}</div>
//                   <div className="text-sm text-gray-500">{item.price} €</div>
//                   <div className="mt-2 flex items-center gap-2">
//                     <button className="px-2 py-0.5 border rounded" onClick={() => updateQty(item.id, Math.max(1, item.qty - 1))}>-</button>
//                     <div className="px-3">{item.qty}</div>
//                     <button className="px-2 py-0.5 border rounded" onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
//                   </div>
//                 </div>
//                 <button onClick={() => removeFromCart(item.id)} className="text-red-500 p-1"><FiTrash2 /></button>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>

//       <div className="p-4 border-t">
//         <div className="flex justify-between items-center mb-3">
//           <div className="text-sm text-gray-500">Total</div>
//           <div className="text-lg font-semibold">{total.toFixed(2)} €</div>
//         </div>

//         <div className="flex gap-2">
//           <button onClick={() => alert("Checkout simulé")} className="flex-1 bg-blue-600 text-white py-2 rounded">Checkout</button>
//           <button onClick={clearCart} className="px-3 py-2 border rounded">Vider</button>
//         </div>
//       </div>
//     </motion.div>
//   );
// }
