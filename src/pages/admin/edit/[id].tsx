// "use client";

// import React, { useEffect, useState } from "react";
// import {
//   databases,
//   DATABASE_ID,
//   PRODUCT_COLLECTION_ID,
// } from "@/libs/appwrite";
// import { Models } from "appwrite";
// import {
//   Box,
//   Button,
//   TextField,
//   Typography,
//   Snackbar,
//   Alert,
// } from "@mui/material";
// import { useRouter, useParams } from "next/navigation";

// export type Product = Models.Document & {
//   name: string;
//   price: number;
//   description: string;
//   category?: string;
//   image?: string;
// };

// const EditProductPage: React.FC = () => {
//   const router = useRouter();
//   const params = useParams();
//   const productId = params?.id as string;

//   const [form, setForm] = useState<Partial<Product>>({});
//   const [loading, setLoading] = useState(true);
//   const [snackbar, setSnackbar] = useState({
//     open: false,
//     message: "",
//     severity: "success" as "success" | "error",
//   });

//   // Fetch product
//   useEffect(() => {
//     const fetchProduct = async () => {
//       try {
//         const res = await databases.getDocument<Product>(
//           DATABASE_ID,
//           PRODUCT_COLLECTION_ID,
//           productId
//         );
//         setForm({
//           name: res.name,
//           price: res.price,
//           description: res.description,
//           category: res.category,
//           image: res.image,
//         });
//       } catch (err) {
//         console.error("Error fetching product:", err);
//         setSnackbar({
//           open: true,
//           message: "❌ Failed to load product",
//           severity: "error",
//         });
//       } finally {
//         setLoading(false);
//       }
//     };
//     if (productId) fetchProduct();
//   }, [productId]);

//   // Update product
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!productId) return;
//     try {
//       await databases.updateDocument<Product>(
//         DATABASE_ID,
//         PRODUCT_COLLECTION_ID,
//         productId,
//         form
//       );
//       setSnackbar({
//         open: true,
//         message: "✅ Product updated successfully!",
//         severity: "success",
//       });
//       setTimeout(() => router.push("/admin"), 1500);
//     } catch (err) {
//       console.error("Error updating product:", err);
//       setSnackbar({
//         open: true,
//         message: "❌ Failed to update product",
//         severity: "error",
//       });
//     }
//   };

//   if (loading) {
//     return (
//       <Box className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
//         Loading...
//       </Box>
//     );
//   }

//   return (
//     <Box
//       sx={{
//         p: 4,
//         minHeight: "100vh",
//         background: "linear-gradient(to bottom, #0f172a, #000)",
//         color: "white",
//         display: "flex",
//         justifyContent: "center",
//       }}
//     >
//       <form
//         onSubmit={handleSubmit}
//         style={{
//           display: "flex",
//           flexDirection: "column",
//           gap: "1rem",
//           maxWidth: "500px",
//           width: "100%",
//           background: "rgba(255,255,255,0.05)",
//           padding: "1.5rem",
//           borderRadius: "12px",
//         }}
//       >
//         <Typography variant="h5" gutterBottom>
//           ✏️ Edit Product
//         </Typography>

//         <TextField
//           label="Name"
//           fullWidth
//           value={form.name ?? ""}
//           onChange={(e) => setForm({ ...form, name: e.target.value })}
//           InputProps={{ style: { color: "white" } }}
//           InputLabelProps={{ style: { color: "#bbb" } }}
//         />
//         <TextField
//           label="Price"
//           type="number"
//           fullWidth
//           value={form.price ?? ""}
//           onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
//           InputProps={{ style: { color: "white" } }}
//           InputLabelProps={{ style: { color: "#bbb" } }}
//         />
//         <TextField
//           label="Description"
//           fullWidth
//           multiline
//           minRows={2}
//           value={form.description ?? ""}
//           onChange={(e) => setForm({ ...form, description: e.target.value })}
//           InputProps={{ style: { color: "white" } }}
//           InputLabelProps={{ style: { color: "#bbb" } }}
//         />
//         <TextField
//           label="Category"
//           fullWidth
//           value={form.category ?? ""}
//           onChange={(e) => setForm({ ...form, category: e.target.value })}
//           InputProps={{ style: { color: "white" } }}
//           InputLabelProps={{ style: { color: "#bbb" } }}
//         />
//         <TextField
//           label="Image URL"
//           fullWidth
//           value={form.image ?? ""}
//           onChange={(e) => setForm({ ...form, image: e.target.value })}
//           InputProps={{ style: { color: "white" } }}
//           InputLabelProps={{ style: { color: "#bbb" } }}
//         />

//         <Button type="submit" variant="contained" color="primary">
//           Save Changes
//         </Button>
//         <Button
//           variant="outlined"
//           color="inherit"
//           onClick={() => router.push("/admin")}
//         >
//           Cancel
//         </Button>
//       </form>

//       <Snackbar
//         open={snackbar.open}
//         autoHideDuration={3000}
//         onClose={() => setSnackbar({ ...snackbar, open: false })}
//       >
//         <Alert severity={snackbar.severity} variant="filled">
//           {snackbar.message}
//         </Alert>
//       </Snackbar>
//     </Box>
//   );
// };

// export default EditProductPage;

"use client";

import React, { useEffect, useState } from "react";
import {
  databases,
  DATABASE_ID,
  PRODUCT_COLLECTION_ID,
} from "@/libs/appwrite";
import { Models } from "appwrite";
import {
  Box,
  Button,
  TextField,
  Typography,
  Snackbar,
  Alert,
} from "@mui/material";
import { useParams, useRouter } from "next/navigation";

export type Product = Models.Document & {
  name: string;
  price: number;
  description: string;
  category?: string;
  image?: string;
};

const EditProductPage: React.FC = () => {
  const params = useParams();
  const id = params?.id as string | undefined; 
  const router = useRouter();

  const [form, setForm] = useState<Partial<Product>>({});
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: "success" | "error";
  }>({ open: false, message: "", severity: "success" });

  
  const fetchProduct = async () => {
    if (!id) return;
    try {
      const product = await databases.getDocument<Product>(
        DATABASE_ID,
        PRODUCT_COLLECTION_ID,
        id
      );
      setForm({
        name: product.name,
        price: product.price,
        description: product.description,
        category: product.category,
        image: product.image,
      });
    } catch (err) {
      console.error("Error fetching product:", err);
      setSnackbar({
        open: true,
        message: " Failed to load product",
        severity: "error",
      });
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;
    setLoading(true);
    try {
      await databases.updateDocument<Product>(
        DATABASE_ID,
        PRODUCT_COLLECTION_ID,
        id,
        {
          name: form.name ?? "",
          price: Number(form.price ?? 0),
          description: form.description ?? "",
          category: form.category ?? "",
          image: form.image ?? "",
        }
      );
      setSnackbar({
        open: true,
        message: " Product updated successfully",
        severity: "success",
      });
      setTimeout(() => router.push("/admin"), 1500); 
    } catch (err) {
      console.error("Error updating product:", err);
      setSnackbar({
        open: true,
        message: " Failed to update product",
        severity: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(to bottom, #0f172a, #000)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "white",
        p: 3,
      }}
    >
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          width: "100%",
          maxWidth: 500,
          background: "rgba(255,255,255,0.05)",
          padding: "2rem",
          borderRadius: "12px",
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
        }}
      >
        <Typography variant="h5" fontWeight="bold" textAlign="center" mb={2}>
          Edit Product
        </Typography>

        <TextField
          label="Name"
          fullWidth
          value={form.name ?? ""}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          InputProps={{ style: { color: "white" } }}
          InputLabelProps={{ style: { color: "#bbb" } }}
        />

        <TextField
          label="Price"
          type="number"
          fullWidth
          value={form.price ?? ""}
          onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
          InputProps={{ style: { color: "white" } }}
          InputLabelProps={{ style: { color: "#bbb" } }}
        />

        <TextField
          label="Description"
          fullWidth
          multiline
          minRows={2}
          value={form.description ?? ""}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          InputProps={{ style: { color: "white" } }}
          InputLabelProps={{ style: { color: "#bbb" } }}
        />

        <TextField
          label="Category"
          fullWidth
          value={form.category ?? ""}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          InputProps={{ style: { color: "white" } }}
          InputLabelProps={{ style: { color: "#bbb" } }}
        />

        <TextField
          label="Image URL"
          fullWidth
          value={form.image ?? ""}
          onChange={(e) => setForm({ ...form, image: e.target.value })}
          InputProps={{ style: { color: "white" } }}
          InputLabelProps={{ style: { color: "#bbb" } }}
        />

        <Box sx={{ display: "flex", gap: 2, justifyContent: "center" }}>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            disabled={loading}
          >
            {loading ? "Saving..." : "Update Product"}
          </Button>
          <Button
            variant="outlined"
            color="secondary"
            onClick={() => router.push("/admin")}
          >
            Cancel
          </Button>
        </Box>
      </Box>

     
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert severity={snackbar.severity} sx={{ width: "100%" }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default EditProductPage;
