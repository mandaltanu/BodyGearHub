// import { useEffect, useState } from "react";
// import Cart from "@/components/ui/Cart";
// import { Product } from "@/components/ui/ProductCard";

// type CartItem = Product & { quantity: number };

// export default function CartPage() {
//   const [cart, setCart] = useState<CartItem[]>([]);

  
//   useEffect(() => {
//     const stored = localStorage.getItem("cart");
//     if (stored) setCart(JSON.parse(stored));
//   }, []);

 
//   const removeFromCart = (id: string) => {
//     const updated = cart.filter((item) => item.$id !== id);
//     setCart(updated);
//     localStorage.setItem("cart", JSON.stringify(updated));
//   };

  
//   const updateQuantity = (id: string, quantity: number) => {
//     const updated = cart.map((item) =>
//       item.$id === id ? { ...item, quantity } : item
//     );
//     setCart(updated);
//     localStorage.setItem("cart", JSON.stringify(updated));
//   };

//   return (
//     <main className="min-h-screen bg-gray-900 text-gray-200 p-8">
//       <h1 className="text-4xl font-bold text-yellow-400 mb-8">🛒 Your Cart</h1>

//       {cart.length === 0 ? (
//         <p className="text-gray-400">Your cart is empty.</p>
//       ) : (
//         <div className="bg-gray-800/50 p-5 rounded-2xl shadow-xl backdrop-blur-md">
//           <Cart
//             items={cart}
//             onRemove={removeFromCart}
//             onUpdateQuantity={updateQuantity}
//             dark
//           />
//         </div>
//       )}
//     </main>
//   );
// }

"use client";

import React, { useEffect, useState } from "react";
import Cart from "@/components/ui/Cart";
import { Product } from "@/components/ui/ProductCard";

type CartItem = Product & { quantity: number };

const CartPage: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [confirmId, setConfirmId] = useState<string | null>(null);

  // Load cart from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("cart");
    if (stored) setCart(JSON.parse(stored) as CartItem[]);
  }, []);

  // Ask for confirmation instead of removing immediately
  const removeFromCart = (id: string) => {
    setConfirmId(id);
  };

  // Confirm removal
  const confirmRemove = () => {
    if (confirmId) {
      const updated: CartItem[] = cart.filter((item) => item.$id !== confirmId);
      setCart(updated);
      localStorage.setItem("cart", JSON.stringify(updated));
      setConfirmId(null);
    }
  };

  // Cancel removal
  const cancelRemove = () => {
    setConfirmId(null);
  };

  // Update quantity
  const updateQuantity = (id: string, quantity: number) => {
    const updated: CartItem[] = cart.map((item) =>
      item.$id === id ? { ...item, quantity } : item
    );
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  return (
    <main className="min-h-screen bg-gray-900 text-gray-200 p-8 relative">
      <h1 className="text-4xl font-bold text-yellow-400 mb-8">🛒 Your Cart</h1>

      {cart.length === 0 ? (
        <p className="text-gray-400">Your cart is empty.</p>
      ) : (
        <div className="bg-gray-800/50 p-5 rounded-2xl shadow-xl backdrop-blur-md">
          <Cart
            items={cart}
            onRemove={removeFromCart}
            onUpdateQuantity={updateQuantity}
            dark
          />
        </div>
      )}

      {/* Confirmation Modal */}
      {confirmId && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-gray-800 p-6 rounded-xl shadow-lg w-80 text-center border border-gray-700">
            <h3 className="text-lg font-semibold text-yellow-400">
              Remove Item
            </h3>
            <p className="text-gray-300 mt-2">
              Are you sure you want to remove this item from your cart?
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <button
                onClick={cancelRemove}
                className="px-4 py-2 bg-gray-600 hover:bg-gray-500 text-white rounded-lg transition"
              >
                Cancel
              </button>
              <button
                onClick={confirmRemove}
                className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white rounded-lg transition shadow-md hover:shadow-red-500/40"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default CartPage;
