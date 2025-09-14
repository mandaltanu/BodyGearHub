"use client";

import React, { useEffect, useState } from "react";
import {
  databases,
  DATABASE_ID,
  PRODUCT_COLLECTION_ID,
} from "@/libs/appwrite";
import { Models, Query } from "appwrite";
import {
  Box,
  Card,
  CardContent,
  Typography,
  IconButton,
  Snackbar,
  Alert,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { Delete, Edit, Add } from "@mui/icons-material";
import Link from "next/link";

export type Product = Models.Document & {
  name: string;
  price: number;
  description: string;
  category?: string;
  image?: string;
};

const AdminPage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success" as "success" | "error",
  });

  const [deleteDialog, setDeleteDialog] = useState<{
    open: boolean;
    product: Product | null;
  }>({ open: false, product: null });

  const fetchProducts = async () => {
    try {
      const res = await databases.listDocuments<Product>(
        DATABASE_ID,
        PRODUCT_COLLECTION_ID,
        [Query.limit(1000)]
      );
      setProducts(res.documents);
    } catch (err) {
      console.error("Error fetching products:", err);
      setSnackbar({
        open: true,
        message: " Failed to load products",
        severity: "error",
      });
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async () => {
    if (!deleteDialog.product) return;

    try {
      await databases.deleteDocument(
        DATABASE_ID,
        PRODUCT_COLLECTION_ID,
        deleteDialog.product.$id
      );
      await fetchProducts();
      setSnackbar({
        open: true,
        message: " Product deleted successfully!",
        severity: "success",
      });
    } catch (err) {
      console.error("Error deleting product:", err);
      setSnackbar({
        open: true,
        message: " Failed to delete product",
        severity: "error",
      });
    } finally {
      setDeleteDialog({ open: false, product: null });
    }
  };

  return (
    <Box
      sx={{
        p: 4,
        minHeight: "100vh",
        background: "linear-gradient(to bottom, #0f172a, #000)",
        color: "white",
      }}
    >
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Typography variant="h4" gutterBottom fontWeight="bold">
          Admin – Manage Products
        </Typography>

        
        <Link href="/admin/add" passHref>
          <Button
            variant="contained"
            color="primary"
            startIcon={<Add />}
            sx={{ borderRadius: "10px" }}
          >
            Add Product
          </Button>
        </Link>
      </Box>

      
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "1.5rem",
          marginTop: "2rem",
        }}
      >
        {products.map((product) => (
          <Card
            key={product.$id}
            sx={{
              width: 300,
              background: "rgba(255,255,255,0.08)",
              color: "white",
              borderRadius: "12px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.4)",
            }}
          >
            <CardContent>
              <Typography variant="h6" fontWeight="bold">
                {product.name}
              </Typography>
              <Typography color="info.main" fontWeight="bold">
                ${product.price}
              </Typography>
              <Typography sx={{ color: "#bbb", mt: 1 }}>
                {product.category}
              </Typography>
              <Typography variant="body2" sx={{ mt: 1 }}>
                {product.description}
              </Typography>
              {product.image && (
                <img
                  src={product.image}
                  alt={product.name}
                  style={{
                    width: "100%",
                    height: 150,
                    objectFit: "cover",
                    marginTop: 10,
                    borderRadius: 8,
                  }}
                />
              )}

              <Box sx={{ mt: 2, display: "flex", gap: 1 }}>
               
                <Link href={`/admin/edit/${product.$id}`} passHref>
                  <IconButton color="primary">
                    <Edit />
                  </IconButton>
                </Link>

                <IconButton
                  color="error"
                  onClick={() =>
                    setDeleteDialog({ open: true, product: product })
                  }
                >
                  <Delete />
                </IconButton>
              </Box>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog
        open={deleteDialog.open}
        onClose={() => setDeleteDialog({ open: false, product: null })}
      >
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          Are you sure you want to delete{" "}
          <strong>{deleteDialog.product?.name}</strong>?
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => setDeleteDialog({ open: false, product: null })}
            color="inherit"
          >
            Cancel
          </Button>
          <Button onClick={handleDelete} color="error" variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert severity={snackbar.severity} variant="filled">
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default AdminPage;
