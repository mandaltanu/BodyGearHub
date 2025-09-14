// import { GetServerSideProps } from "next";
// import {
//   databases,
//   DATABASE_ID,
//   PRODUCT_COLLECTION_ID,
//   CATEGORY_COLLECTION_ID,
// } from "@/libs/appwrite";
// import { useState, useMemo, useEffect } from "react";
// import ProductCard, { Product } from "@/components/ui/ProductCard";
// import SearchBar from "@/components/ui/SearchBar";
// import Link from "next/link";
// import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
// import { Query } from "appwrite"; 

// export type Category = {
//   $id: string;
//   name: string;
// };

// type Props = {
//   products: Product[];
//   categories: Category[];
//   error?: string;
// };

// export default function ProductsPage({
//   products = [],
//   categories = [],
//   error,
// }: Props) {
//   const [search, setSearch] = useState("");
//   const [minPrice, setMinPrice] = useState("");
//   const [maxPrice, setMaxPrice] = useState("");
//   const [selectedCategory, setSelectedCategory] = useState<string>("all");

//   const [currentPage, setCurrentPage] = useState(1);
//   const itemsPerPage = 6;

//   const [cartCount, setCartCount] = useState(0);
//   useEffect(() => {
//     const stored = localStorage.getItem("cart");
//     if (stored) setCartCount(JSON.parse(stored).length);
//   }, []);

//   const addToCart = (product: Product) => {
//     const stored = localStorage.getItem("cart");
//     const prev: any[] = stored ? JSON.parse(stored) : [];
//     const existing = prev.find((item) => item.$id === product.$id);
//     let updatedCart;
//     if (existing) {
//       updatedCart = prev.map((item) =>
//         item.$id === product.$id
//           ? { ...item, quantity: item.quantity + 1 }
//           : item
//       );
//     } else {
//       updatedCart = [...prev, { ...product, quantity: 1 }];
//     }
//     localStorage.setItem("cart", JSON.stringify(updatedCart));
//     setCartCount(updatedCart.length);
//   };

//   useEffect(() => {
//     setCurrentPage(1);
//   }, [search, selectedCategory, minPrice, maxPrice]);

//   const filteredProducts = useMemo(() => {
//     return (products ?? [])
//       .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
//       .filter((p) =>
//         selectedCategory === "all" ? true : p.category === selectedCategory
//       )
//       .filter((p) => {
//         const price = Number(p.price);
//         const min = minPrice ? Number(minPrice) : 0;
//         const max = maxPrice ? Number(maxPrice) : Infinity;
//         return price >= min && price <= max;
//       });
//   }, [products, search, selectedCategory, minPrice, maxPrice]);

//   const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
//   const paginatedProducts = useMemo(() => {
//     const startIndex = (currentPage - 1) * itemsPerPage;
//     const endIndex = startIndex + itemsPerPage;
//     return filteredProducts.slice(startIndex, endIndex);
//   }, [filteredProducts, currentPage]);

//   return (
//     <main className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-950 text-gray-200 p-8">
//       <div className="flex items-center justify-between gap-3 mb-6 flex-wrap">
//         <div className="flex items-center gap-3">
//           <h1 className="text-4xl font-extrabold tracking-tight text-white">
//             Gym Supplements & Gear
//           </h1>
//         </div>

//         <Link href="/cart">
//           <button className="flex items-center gap-2 bg-yellow-500 px-4 py-2 rounded-xl font-semibold hover:bg-yellow-600">
//             <ShoppingCartIcon />
//             Cart ({cartCount})
//           </button>
//         </Link>
//       </div>

//       <div className="bg-gray-800/40 p-5 rounded-2xl shadow-lg backdrop-blur-md border border-gray-700/40 mb-6">
//         <SearchBar
//           search={search}
//           minPrice={minPrice}
//           maxPrice={maxPrice}
//           onSearchChange={setSearch}
//           onMinPriceChange={setMinPrice}
//           onMaxPriceChange={setMaxPrice}
//           dark
//         />
//       </div>

//       <div className="flex gap-3 my-6 flex-wrap">
//         <button
//           onClick={() => setSelectedCategory("all")}
//           className={`px-5 py-2.5 rounded-2xl font-semibold text-sm shadow-lg transition-all duration-300 ${
//             selectedCategory === "all"
//               ? "bg-gradient-to-r from-yellow-400 to-yellow-600 text-black"
//               : "bg-gray-800/70 text-gray-300 hover:bg-gray-700"
//           }`}
//         >
//           All
//         </button>
//         {categories.map((cat) => (
//           <button
//             key={cat.$id}
//             onClick={() => setSelectedCategory(cat.name)}
//             className={`px-5 py-2.5 rounded-2xl font-semibold text-sm shadow-lg transition-all duration-300 ${
//               selectedCategory === cat.name
//                 ? "bg-gradient-to-r from-yellow-400 to-yellow-600 text-black"
//                 : "bg-gray-800/70 text-gray-300 hover:bg-gray-700"
//             }`}
//           >
//             {cat.name}
//           </button>
//         ))}
//       </div>

//       {error && (
//         <p className="text-red-400 bg-red-900/30 p-3 rounded-lg">{error}</p>
//       )}

//       {paginatedProducts.length === 0 ? (
//         <p className="text-gray-400 mt-10 text-center text-lg">
//           No products found. Try adjusting filters.
//         </p>
//       ) : (
//         <>
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-8">
//             {paginatedProducts.map((product) => (
//               <div
//                 key={product.$id}
//                 className="bg-gray-800/50 rounded-2xl shadow-xl hover:shadow-2xl transition transform hover:-translate-y-1 border border-gray-700/50 backdrop-blur-md"
//               >
//                 <ProductCard
//                   product={product}
//                   onAdd={addToCart}
//                   categories={categories}
//                 />
//               </div>
//             ))}
//           </div>

//           <div className="flex justify-center items-center gap-3 mt-8 flex-wrap">
//             <button
//               onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
//               disabled={currentPage === 1}
//               className={`px-4 py-2 rounded-lg font-semibold ${
//                 currentPage === 1
//                   ? "bg-gray-700 text-gray-500 cursor-not-allowed"
//                   : "bg-gray-700 text-gray-300 hover:bg-gray-600"
//               }`}
//             >
//               Previous
//             </button>

//             {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
//               <button
//                 key={page}
//                 onClick={() => setCurrentPage(page)}
//                 className={`px-4 py-2 rounded-lg font-semibold ${
//                   currentPage === page
//                     ? "bg-yellow-500 text-black"
//                     : "bg-gray-700 text-gray-300 hover:bg-gray-600"
//                 }`}
//               >
//                 {page}
//               </button>
//             ))}

//             <button
//               onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
//               disabled={currentPage === totalPages}
//               className={`px-4 py-2 rounded-lg font-semibold ${
//                 currentPage === totalPages
//                   ? "bg-gray-700 text-gray-500 cursor-not-allowed"
//                   : "bg-gray-700 text-gray-300 hover:bg-gray-600"
//               }`}
//             >
//               Next
//             </button>
//           </div>
//         </>
//       )}
//     </main>
//   );
// }

// export const getServerSideProps: GetServerSideProps<Props> = async () => {
//   try {
//     const [productsRes, categoriesRes] = await Promise.all([
//       databases.listDocuments<Product>(
//         DATABASE_ID,
//         PRODUCT_COLLECTION_ID,
//         [Query.limit(1000)] 
//       ),
//       databases.listDocuments<any>(DATABASE_ID, CATEGORY_COLLECTION_ID, [
//         Query.limit(100),
//       ]),
//     ]);

//     const categories: Category[] = (categoriesRes.documents ?? []).map((c) => ({
//       $id: c.$id,
//       name: c["category-name"],
//     }));

//     return {
//       props: {
//         products: productsRes.documents ?? [],
//         categories,
//       },
//     };
//   } catch (err) {
//     console.error("Error fetching data:", err);
//     return {
//       props: {
//         products: [],
//         categories: [],
//         error: "Failed to load products.",
//       },
//     };
//   }
// };








import { GetServerSideProps } from "next";
import {
  databases,
  DATABASE_ID,
  PRODUCT_COLLECTION_ID,
  CATEGORY_COLLECTION_ID,
} from "@/libs/appwrite";
import { useState, useMemo, useEffect } from "react";
import ProductCard, { Product } from "@/components/ui/ProductCard";
import SearchBar from "@/components/ui/SearchBar";
import Link from "next/link";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { Query } from "appwrite";

export type Category = {
  $id: string;
  name: string;
};

type Props = {
  products: Product[];
  categories: Category[];
  error?: string;
};

type CartItem = Product & { quantity: number };

export default function ProductsPage({
  products = [],
  categories = [],
  error,
}: Props) {
  const [search, setSearch] = useState<string>("");
  const [minPrice, setMinPrice] = useState<string>("");
  const [maxPrice, setMaxPrice] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 6;

  const [cartCount, setCartCount] = useState<number>(0);

  
  useEffect(() => {
    const stored = localStorage.getItem("cart");
    if (stored) {
      const parsed: CartItem[] = JSON.parse(stored);
      setCartCount(parsed.length);
    }
  }, []);

  
  const addToCart = (product: Product) => {
    const stored = localStorage.getItem("cart");
    const prev: CartItem[] = stored ? JSON.parse(stored) : [];
    const existing = prev.find((item) => item.$id === product.$id);

    let updatedCart: CartItem[];
    if (existing) {
      updatedCart = prev.map((item) =>
        item.$id === product.$id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      updatedCart = [...prev, { ...product, quantity: 1 }];
    }

    localStorage.setItem("cart", JSON.stringify(updatedCart));
    setCartCount(updatedCart.length);
  };

  
  useEffect(() => {
    setCurrentPage(1);
  }, [search, selectedCategory, minPrice, maxPrice]);

  
  const filteredProducts = useMemo(() => {
    return (products ?? [])
      .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
      .filter((p) =>
        selectedCategory === "all" ? true : p.category === selectedCategory
      )
      .filter((p) => {
        const price = Number(p.price);
        const min = minPrice ? Number(minPrice) : 0;
        const max = maxPrice ? Number(maxPrice) : Infinity;
        return price >= min && price <= max;
      });
  }, [products, search, selectedCategory, minPrice, maxPrice]);

  
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filteredProducts.slice(startIndex, endIndex);
  }, [filteredProducts, currentPage]);

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-950 text-gray-200 p-8">
      
      <div className="flex items-center justify-between gap-3 mb-6 flex-wrap">
        <div className="flex items-center gap-3">
          <h1 className="text-4xl font-extrabold tracking-tight text-white">
            Gym Supplements & Gear
          </h1>
        </div>

        <Link href="/cart">
          <button className="flex items-center gap-2 bg-yellow-500 px-4 py-2 rounded-xl font-semibold hover:bg-yellow-600">
            <ShoppingCartIcon />
            Cart ({cartCount})
          </button>
        </Link>
      </div>

  
      <div className="bg-gray-800/40 p-5 rounded-2xl shadow-lg backdrop-blur-md border border-gray-700/40 mb-6">
        <SearchBar
          search={search}
          minPrice={minPrice}
          maxPrice={maxPrice}
          onSearchChange={setSearch}
          onMinPriceChange={setMinPrice}
          onMaxPriceChange={setMaxPrice}
          dark
        />
      </div>

      
      <div className="flex gap-3 my-6 flex-wrap">
        <button
          onClick={() => setSelectedCategory("all")}
          className={`px-5 py-2.5 rounded-2xl font-semibold text-sm shadow-lg transition-all duration-300 ${
            selectedCategory === "all"
              ? "bg-gradient-to-r from-yellow-400 to-yellow-600 text-black"
              : "bg-gray-800/70 text-gray-300 hover:bg-gray-700"
          }`}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat.$id}
            onClick={() => setSelectedCategory(cat.name)}
            className={`px-5 py-2.5 rounded-2xl font-semibold text-sm shadow-lg transition-all duration-300 ${
              selectedCategory === cat.name
                ? "bg-gradient-to-r from-yellow-400 to-yellow-600 text-black"
                : "bg-gray-800/70 text-gray-300 hover:bg-gray-700"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      
      {error && (
        <p className="text-red-400 bg-red-900/30 p-3 rounded-lg">{error}</p>
      )}

      
      {paginatedProducts.length === 0 ? (
        <p className="text-gray-400 mt-10 text-center text-lg">
          No products found. Try adjusting filters.
        </p>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-8">
            {paginatedProducts.map((product) => (
              <div
                key={product.$id}
                className="bg-gray-800/50 rounded-2xl shadow-xl hover:shadow-2xl transition transform hover:-translate-y-1 border border-gray-700/50 backdrop-blur-md"
              >
                <ProductCard
                  product={product}
                  onAdd={addToCart}
                  categories={categories}
                />
              </div>
            ))}
          </div>

        
          <div className="flex justify-center items-center gap-3 mt-8 flex-wrap">
            <button
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className={`px-4 py-2 rounded-lg font-semibold ${
                currentPage === 1
                  ? "bg-gray-700 text-gray-500 cursor-not-allowed"
                  : "bg-gray-700 text-gray-300 hover:bg-gray-600"
              }`}
            >
              Previous
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`px-4 py-2 rounded-lg font-semibold ${
                  currentPage === page
                    ? "bg-yellow-500 text-black"
                    : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                }`}
              >
                {page}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
              className={`px-4 py-2 rounded-lg font-semibold ${
                currentPage === totalPages
                  ? "bg-gray-700 text-gray-500 cursor-not-allowed"
                  : "bg-gray-700 text-gray-300 hover:bg-gray-600"
              }`}
            >
              Next
            </button>
          </div>
        </>
      )}
    </main>
  );
}

export const getServerSideProps: GetServerSideProps<Props> = async () => {
  try {
    const [productsRes, categoriesRes] = await Promise.all([
      databases.listDocuments<Product>(
        DATABASE_ID,
        PRODUCT_COLLECTION_ID,
        [Query.limit(1000)]
      ),
      databases.listDocuments<any>(DATABASE_ID, CATEGORY_COLLECTION_ID, [
        Query.limit(100),
      ]),
    ]);

    const categories: Category[] = (categoriesRes.documents ?? []).map((c) => ({
      $id: c.$id,
      name: c["category-name"],
    }));

    return {
      props: {
        products: productsRes.documents ?? [],
        categories,
      },
    };
  } catch (err) {
    console.error("Error fetching data:", err);
    return {
      props: {
        products: [],
        categories: [],
        error: "Failed to load products.",
      },
    };
  }
};










// "use client";

// import { useState, useEffect } from "react";
// import {
//   databases,
//   DATABASE_ID,
//   PRODUCT_COLLECTION_ID,
//   CATEGORY_COLLECTION_ID,
// } from "@/libs/appwrite";
// import { useQuery } from "@tanstack/react-query";
// import { Query } from "appwrite";
// import ProductCard, { Product } from "@/components/ui/ProductCard";
// import SearchBar from "@/components/ui/SearchBar";
// import Link from "next/link";
// import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

// export type Category = {
//   $id: string;
//   name: string;
// };

// const itemsPerPage = 6;

// async function fetchProducts(
//   page: number,
//   search: string,
//   selectedCategory: string,
//   minPrice: string,
//   maxPrice: string
// ) {
//   const queries: any[] = [Query.limit(itemsPerPage), Query.offset((page - 1) * itemsPerPage)];

//   if (selectedCategory !== "all") {
//     queries.push(Query.equal("category", selectedCategory));
//   }

//   if (minPrice) queries.push(Query.greaterThanEqual("price", Number(minPrice)));
//   if (maxPrice) queries.push(Query.lessThanEqual("price", Number(maxPrice)));

//   const res = await databases.listDocuments<Product>(
//     DATABASE_ID,
//     PRODUCT_COLLECTION_ID,
//     queries
//   );

//   let docs = res.documents ?? [];

//   // ✅ Client-side search filter (fixes your issue)
//   if (search) {
//     const lower = search.toLowerCase();
//     docs = docs.filter((p) => p.name.toLowerCase().includes(lower));
//   }

//   return {
//     products: docs,
//     total: res.total, // still use Appwrite total for pagination
//   };
// }

// async function fetchCategories() {
//   const res = await databases.listDocuments<any>(DATABASE_ID, CATEGORY_COLLECTION_ID, [
//     Query.limit(100),
//   ]);

//   return (res.documents ?? []).map((c) => ({
//     $id: c.$id,
//     name: c["category-name"],
//   }));
// }

// export default function ProductsPage() {
//   const [search, setSearch] = useState("");
//   const [minPrice, setMinPrice] = useState("");
//   const [maxPrice, setMaxPrice] = useState("");
//   const [selectedCategory, setSelectedCategory] = useState<string>("all");

//   const [currentPage, setCurrentPage] = useState(1);
//   const [cartCount, setCartCount] = useState(0);

//   useEffect(() => {
//     const stored = localStorage.getItem("cart");
//     if (stored) setCartCount(JSON.parse(stored).length);
//   }, []);

//   // Reset to page 1 on filter changes
//   useEffect(() => {
//     setCurrentPage(1);
//   }, [search, selectedCategory, minPrice, maxPrice]);

//   // ✅ Fetch categories
//   const {
//     data: categories = [],
//     isError: catError,
//     isLoading: catLoading,
//   } = useQuery({
//     queryKey: ["categories"],
//     queryFn: fetchCategories,
//   });

//   // ✅ Fetch products with pagination
//     const {
//     data,
//     isError,
//     isLoading,
//   } = useQuery({
//     queryKey: ["products", currentPage, search, selectedCategory, minPrice, maxPrice],
//     queryFn: () => fetchProducts(currentPage, search, selectedCategory, minPrice, maxPrice),
//     placeholderData: (prev) => prev, // ✅ replaces keepPreviousData
//   });


//   const products = data?.products ?? [];
//   const totalPages = Math.ceil((data?.total ?? 0) / itemsPerPage);

//   const addToCart = (product: Product) => {
//     const stored = localStorage.getItem("cart");
//     const prev: any[] = stored ? JSON.parse(stored) : [];
//     const existing = prev.find((item) => item.$id === product.$id);
//     let updatedCart;
//     if (existing) {
//       updatedCart = prev.map((item) =>
//         item.$id === product.$id
//           ? { ...item, quantity: item.quantity + 1 }
//           : item
//       );
//     } else {
//       updatedCart = [...prev, { ...product, quantity: 1 }];
//     }
//     localStorage.setItem("cart", JSON.stringify(updatedCart));
//     setCartCount(updatedCart.length);
//   };

//   return (
//     <main className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-950 text-gray-200 p-8">
//       <div className="flex items-center justify-between gap-3 mb-6 flex-wrap">
//         <div className="flex items-center gap-3">
//           <h1 className="text-4xl font-extrabold tracking-tight text-white">
//             Gym Supplements & Gear
//           </h1>
//         </div>

//         <Link href="/cart">
//           <button className="flex items-center gap-2 bg-yellow-500 px-4 py-2 rounded-xl font-semibold hover:bg-yellow-600">
//             <ShoppingCartIcon />
//             Cart ({cartCount})
//           </button>
//         </Link>
//       </div>

//       {/* Search Bar */}
//       <div className="bg-gray-800/40 p-5 rounded-2xl shadow-lg backdrop-blur-md border border-gray-700/40 mb-6">
//         <SearchBar
//           search={search}
//           minPrice={minPrice}
//           maxPrice={maxPrice}
//           onSearchChange={setSearch}
//           onMinPriceChange={setMinPrice}
//           onMaxPriceChange={setMaxPrice}
//           dark
//         />
//       </div>

//       {/* Categories */}
//       <div className="flex gap-3 my-6 flex-wrap">
//         <button
//           onClick={() => setSelectedCategory("all")}
//           className={`px-5 py-2.5 rounded-2xl font-semibold text-sm shadow-lg transition-all duration-300 ${
//             selectedCategory === "all"
//               ? "bg-gradient-to-r from-yellow-400 to-yellow-600 text-black"
//               : "bg-gray-800/70 text-gray-300 hover:bg-gray-700"
//           }`}
//         >
//           All
//         </button>
//         {categories.map((cat) => (
//           <button
//             key={cat.$id}
//             onClick={() => setSelectedCategory(cat.name)}
//             className={`px-5 py-2.5 rounded-2xl font-semibold text-sm shadow-lg transition-all duration-300 ${
//               selectedCategory === cat.name
//                 ? "bg-gradient-to-r from-yellow-400 to-yellow-600 text-black"
//                 : "bg-gray-800/70 text-gray-300 hover:bg-gray-700"
//             }`}
//           >
//             {cat.name}
//           </button>
//         ))}
//       </div>

//       {/* Error State */}
//       {isError && (
//         <p className="text-red-400 bg-red-900/30 p-3 rounded-lg">
//           Failed to load products.
//         </p>
//       )}

//       {/* Products */}
//       {isLoading ? (
//         <p className="text-gray-400 mt-10 text-center text-lg">Loading...</p>
//       ) : products.length === 0 ? (
//         <p className="text-gray-400 mt-10 text-center text-lg">
//           No products found. Try adjusting filters.
//         </p>
//       ) : (
//         <>
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-8">
//             {products.map((product) => (
//               <div
//                 key={product.$id}
//                 className="bg-gray-800/50 rounded-2xl shadow-xl hover:shadow-2xl transition transform hover:-translate-y-1 border border-gray-700/50 backdrop-blur-md"
//               >
//                 <ProductCard
//                   product={product}
//                   onAdd={addToCart}
//                   categories={categories}
//                 />
//               </div>
//             ))}
//           </div>

//           {/* Pagination */}
//           <div className="flex justify-center items-center gap-3 mt-8 flex-wrap">
//             <button
//               onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
//               disabled={currentPage === 1}
//               className={`px-4 py-2 rounded-lg font-semibold ${
//                 currentPage === 1
//                   ? "bg-gray-700 text-gray-500 cursor-not-allowed"
//                   : "bg-gray-700 text-gray-300 hover:bg-gray-600"
//               }`}
//             >
//               Previous
//             </button>

//             {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
//               <button
//                 key={page}
//                 onClick={() => setCurrentPage(page)}
//                 className={`px-4 py-2 rounded-lg font-semibold ${
//                   currentPage === page
//                     ? "bg-yellow-500 text-black"
//                     : "bg-gray-700 text-gray-300 hover:bg-gray-600"
//                 }`}
//               >
//                 {page}
//               </button>
//             ))}

//             <button
//               onClick={() =>
//                 setCurrentPage((p) => Math.min(p + 1, totalPages))
//               }
//               disabled={currentPage === totalPages}
//               className={`px-4 py-2 rounded-lg font-semibold ${
//                 currentPage === totalPages
//                   ? "bg-gray-700 text-gray-500 cursor-not-allowed"
//                   : "bg-gray-700 text-gray-300 hover:bg-gray-600"
//               }`}
//             >
//               Next
//             </button>
//           </div>
//         </>
//       )}
//     </main>
//   );
// }
