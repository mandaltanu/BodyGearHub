import React from "react";
import Link from "next/link";
import { Models } from "appwrite";
import { storage, APP_BUCKET_ID } from "@/libs/appwrite";
import { Category } from "@/pages/products";

export type Product = Models.Document & {
  name: string;
  price: number;
  image?: string; 
  imageUrl?: string; 
  category?: string; 
};


function getImageUrl(fileId: string, width = 600, height = 600) {
  return storage.getFilePreview(APP_BUCKET_ID, fileId, width, height);
}

type Props = {
  product: Product;
  onAdd: (p: Product) => void;
  categories: Category[];
};

export default function ProductCard({ product, onAdd }: Props) {
  let imgSrc: string | null = null;

  if (product.image) {
    imgSrc = product.image.startsWith("http")
      ? product.image
      : getImageUrl(product.image);
  }

  const categoryName = product.category ?? "Uncategorized";

  return (
    <div className="bg-gray-900 rounded-2xl shadow-lg hover:shadow-xl transition overflow-hidden border border-gray-800">
      <Link href={`/products/${product.$id}`}>
        {imgSrc && (
          <img
            src={imgSrc}
            alt={product.name ? `${product.name} image` : "Product image"}
            className="w-full h-56 object-cover cursor-pointer"
            onError={(e) => {
              if (e.currentTarget.src !== "/fallback.png") {
                e.currentTarget.src = "/fallback.png";
              }
            }}
          />
        )}
      </Link>
      <div className="p-4">
        <Link href={`/products/${product.$id}`}>
          <h2 className="text-lg font-semibold text-white mb-1 cursor-pointer">
            {product.name}
          </h2>
        </Link>
        <p className="text-sm text-gray-400 mb-2">{categoryName}</p>

        <p className="text-xl font-bold text-indigo-400 mb-4">
          {new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
          }).format(product.price)}
        </p>

        <button
          onClick={() => onAdd(product)}
          className="w-full bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-500 focus:ring-2 focus:ring-indigo-400 transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
