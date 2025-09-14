
"use client";

import React, { useState } from "react";
import {
  databases,
  DATABASE_ID,
  PRODUCT_COLLECTION_ID,
} from "@/libs/appwrite";
import { ID } from "appwrite";
import {
  Box,
  Button,
  TextField,
  Typography,
  Snackbar,
  Alert,
} from "@mui/material";
import { useRouter } from "next/navigation";

const AddProductPage: React.FC = () => {
  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
    category: "",
    image: "",
  });

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success" as "success" | "error",
  });

  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (!form.name || !form.description || Number(form.price) <= 0) {
        setSnackbar({
          open: true,
          message: " Please fill all required fields correctly.",
          severity: "error",
        });
        return;
      }

      setLoading(true);

      await databases.createDocument(
        DATABASE_ID,
        PRODUCT_COLLECTION_ID,
        ID.unique(),
        {
          name: form.name,
          price: Number(form.price),
          description: form.description,
          category: form.category,
          image: form.image,
        }
      );

      setSnackbar({
        open: true,
        message: " Product added successfully!",
        severity: "success",
      });

      setTimeout(() => router.push("/admin"), 1500);
    } catch (err) {
      console.error("Error adding product:", err);
      setSnackbar({
        open: true,
        message: " Failed to add product",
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
          Add Product
        </Typography>

        <TextField
          label="Name"
          fullWidth
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          InputProps={{ style: { color: "white" } }}
          InputLabelProps={{ style: { color: "#bbb" } }}
        />
        <TextField
          label="Price"
          type="number"
          fullWidth
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          InputProps={{ style: { color: "white" } }}
          InputLabelProps={{ style: { color: "#bbb" } }}
        />
        <TextField
          label="Description"
          fullWidth
          multiline
          minRows={2}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          InputProps={{ style: { color: "white" } }}
          InputLabelProps={{ style: { color: "#bbb" } }}
        />
        <TextField
          label="Category"
          fullWidth
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          InputProps={{ style: { color: "white" } }}
          InputLabelProps={{ style: { color: "#bbb" } }}
        />
        <TextField
          label="Image URL"
          fullWidth
          value={form.image}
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
            {loading ? "Saving..." : "Add Product"}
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
        <Alert severity={snackbar.severity} variant="filled">
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default AddProductPage;
