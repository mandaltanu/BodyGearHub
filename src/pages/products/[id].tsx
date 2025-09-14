import { GetServerSideProps } from "next";
import {
  databases,
  DATABASE_ID,
  PRODUCT_COLLECTION_ID,
  APP_BUCKET_ID,
  storage,
} from "@/libs/appwrite";
import { Product } from "@/components/ui/ProductCard";
import Link from "next/link";

type Props = {
  product: Product | null;
};

export default function ProductDetails({ product }: Props) {
  if (!product) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-900 text-gray-300">
        <p className="text-lg">❌ Product not found</p>
      </main>
    );
  }

  let imgSrc: string | null = null;
  if (product.image) {
    imgSrc = product.image.startsWith("http")
      ? product.image
      : storage.getFilePreview(APP_BUCKET_ID, product.image, 1000, 1000);
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-950 text-gray-200 p-8">
      <div className="max-w-4xl mx-auto bg-gray-800/60 border border-gray-700/50 rounded-2xl shadow-xl p-8 backdrop-blur-md">
        <Link
          href="/products"
          className="text-sm text-indigo-400 hover:underline mb-4 inline-block"
        >
          ← Back to Products
        </Link>

        {imgSrc && (
          <img
            src={imgSrc}
            alt={product.name}
            className="w-full h-96 object-cover rounded-xl mb-6"
          />
        )}

        <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
        <p className="text-lg text-gray-400 mb-6">
          {product.category ?? "Uncategorized"}
        </p>

        <p className="text-2xl font-bold text-yellow-400 mb-6">
          {new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
          }).format(product.price)}
        </p>

        <p className="text-gray-300 leading-relaxed">
          
          This is a detailed description of {product.name}. You can add fields
          like "description", "brand", "nutrition facts", etc. in your
          Appwrite collection and display them here.
        </p>
      </div>
    </main>
  );
}

export const getServerSideProps: GetServerSideProps<Props> = async (ctx) => {
  const { id } = ctx.query;

  try {
    const product = await databases.getDocument<Product>(
      DATABASE_ID,
      PRODUCT_COLLECTION_ID,
      id as string
    );

    return { props: { product } };
  } catch (err) {
    console.error("Error fetching product:", err);
    return { props: { product: null } };
  }
};
