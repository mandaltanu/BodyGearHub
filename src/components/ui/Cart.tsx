import React from "react";
import { Product } from "./ProductCard";
import { Trash2, ShoppingCart } from "lucide-react";

type CartItem = Product & { quantity: number };

type Props = {
  items: CartItem[];
  onRemove: (id: string) => void;
  onUpdateQuantity: (id: string, quantity: number) => void;
  dark?: boolean;
};

export default function Cart({ items, onRemove, onUpdateQuantity, dark }: Props) {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  });

  return (
    <div
      className={`rounded-2xl shadow-lg p-6 ${
        dark ? "bg-gray-900 border border-gray-800" : "bg-white border border-gray-200"
      }`}
    >
      
      <h2 className="text-xl font-bold flex items-center gap-2 text-yellow-400">
        <ShoppingCart size={20} /> Cart
      </h2>
      <h3 className="mt-2 text-lg font-semibold text-white">Your Cart</h3>

     
      {items.length === 0 ? (
        <p className="text-gray-400 mt-4">No items in cart.</p>
      ) : (
        <ul className="space-y-4 mt-4">
          {items.map((item) => (
            <li
              key={item.$id}
              className="flex items-center gap-3 bg-gray-800 px-4 py-3 rounded-lg"
            >
              {item.imageUrl && (
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="w-12 h-12 object-cover rounded-md"
                />
              )}
              <div className="flex-1">
                <span className="text-gray-200 font-medium">{item.name}</span>
                <p className="text-sm text-gray-400">
                  {formatter.format(item.price)} × {item.quantity}
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <button
                    onClick={() =>
                      onUpdateQuantity(item.$id, Math.max(1, item.quantity - 1))
                    }
                    className="w-8 h-8 flex items-center justify-center bg-gray-700 text-white rounded-lg hover:bg-gray-600"
                  >
                    -
                  </button>
                  <span className="px-2">{item.quantity}</span>
                  <button
                    onClick={() => onUpdateQuantity(item.$id, item.quantity + 1)}
                    className="w-8 h-8 flex items-center justify-center bg-gray-700 text-white rounded-lg hover:bg-gray-600"
                  >
                    +
                  </button>
                  <button
                    onClick={() => onRemove(item.$id)}
                    className="ml-auto text-red-400 hover:text-red-500 transition flex items-center gap-1"
                  >
                    <Trash2 size={16} /> Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

     
      {items.length > 0 && (
        <div className="mt-6 border-t border-gray-700 pt-4 space-y-2">
          <p className="flex justify-between text-gray-300 font-medium">
            <span>Total:</span>
            <span className="text-yellow-400 font-bold">
              {formatter.format(total)}
            </span>
          </p>

          <button className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-2 rounded-lg transition shadow-md hover:shadow-indigo-500/40">
            Checkout
          </button>
        </div>
      )}
    </div>
  );
}

