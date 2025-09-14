// "use client";

// import { useState } from "react";
// import { motion } from "motion/react";
// import { Mail, Phone, MapPin, Send } from "lucide-react";

// export default function ContactPage() {
//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     message: "",
//   });

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
    
//     console.log("Form submitted:", form);
//     alert("Thanks for reaching out! We'll get back to you soon.");
//     setForm({ name: "", email: "", message: "" });
//   };

//   return (
//     <main className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-950 text-gray-200 px-6 py-12">
//       <div className="max-w-5xl mx-auto">
       
//         <motion.div
//           initial={{ opacity: 0, y: -20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           className="text-center mb-12"
//         >
//           <h1 className="text-4xl md:text-6xl font-extrabold text-yellow-400">
//             Contact Support
//           </h1>
//           <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
//             Got questions about supplements, orders, or gear? Reach out to our
//             EliteGainz support team — we’re here to help you succeed.
//           </p>
//         </motion.div>

//         <div className="grid md:grid-cols-2 gap-10">
          
//           <motion.div
//             initial={{ opacity: 0, x: -30 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.6, delay: 0.2 }}
//             className="bg-gray-800/50 border border-gray-700/50 rounded-2xl p-8 shadow-lg backdrop-blur-md"
//           >
//             <h2 className="text-2xl font-semibold mb-6">Get in Touch</h2>
//             <ul className="space-y-5">
//               <li className="flex items-center gap-4">
//                 <Mail className="text-yellow-400 w-6 h-6" />
//                 <span>support@elitegainz.com</span>
//               </li>
//               <li className="flex items-center gap-4">
//                 <Phone className="text-yellow-400 w-6 h-6" />
//                 <span>+1 (800) 555-GAINZ</span>
//               </li>
//               <li className="flex items-center gap-4">
//                 <MapPin className="text-yellow-400 w-6 h-6" />
//                 <span>123 Muscle Street, Fit City, USA</span>
//               </li>
//             </ul>
//           </motion.div>

         
//           <motion.form
//             onSubmit={handleSubmit}
//             initial={{ opacity: 0, x: 30 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.6, delay: 0.4 }}
//             className="bg-gray-800/50 border border-gray-700/50 rounded-2xl p-8 shadow-lg backdrop-blur-md"
//           >
//             <h2 className="text-2xl font-semibold mb-6">Send us a message</h2>

//             <div className="space-y-5">
//               <div>
//                 <label className="block mb-2 text-sm font-medium">Name</label>
//                 <input
//                   type="text"
//                   name="name"
//                   value={form.name}
//                   onChange={handleChange}
//                   required
//                   className="w-full rounded-lg bg-gray-900 border border-gray-700 px-4 py-3 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-500"
//                 />
//               </div>

//               <div>
//                 <label className="block mb-2 text-sm font-medium">Email</label>
//                 <input
//                   type="email"
//                   name="email"
//                   value={form.email}
//                   onChange={handleChange}
//                   required
//                   className="w-full rounded-lg bg-gray-900 border border-gray-700 px-4 py-3 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-500"
//                 />
//               </div>

//               <div>
//                 <label className="block mb-2 text-sm font-medium">Message</label>
//                 <textarea
//                   name="message"
//                   rows={5}
//                   value={form.message}
//                   onChange={handleChange}
//                   required
//                   className="w-full rounded-lg bg-gray-900 border border-gray-700 px-4 py-3 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-500"
//                 />
//               </div>

//               <motion.button
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//                 type="submit"
//                 className="flex items-center justify-center gap-2 w-full bg-yellow-500 text-black font-semibold py-3 rounded-lg hover:bg-yellow-600 transition"
//               >
//                 <Send className="w-5 h-5" /> Send Message
//               </motion.button>
//             </div>
//           </motion.form>
//         </div>
//       </div>
//     </main>
//   );
// }

"use client";

import React from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  CircularProgress,
  Alert,
} from "@mui/material";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import axios, { AxiosError } from "axios";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";

// ----------------------
// Types
// ----------------------
interface ContactFormInputs {
  name: string;
  email: string;
  message: string;
}

interface ApiResponse {
  status?: boolean;
  message?: string;
}

interface ApiError {
  message?: string;
  errors?: Record<string, string[]>;
}


const schema: yup.ObjectSchema<ContactFormInputs> = yup.object({
  name: yup.string().required("Name is required").min(2).max(100),
  email: yup
    .string()
    .email("Please enter a valid email")
    .required("Email is required"),
  message: yup
    .string()
    .required("Message is required")
    .min(10, "Message must be at least 10 characters"),
});


const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

const ContactPage: React.FC = () => {
  const {
    control,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormInputs>({
    resolver: yupResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  
  const mutation = useMutation<ApiResponse, AxiosError<ApiError>, ContactFormInputs>({
    mutationFn: async (formData) => {
      const response = await axios.post<ApiResponse>(
        `${API_BASE_URL}/contact`,
        formData,
        {
          headers: { "Content-Type": "application/json" },
          timeout: 15000,
        }
      );
      return response.data;
    },
    onSuccess: (data) => {
      toast.success(data.message || "Message sent successfully!");
      reset();
    },
    onError: (error) => {
      if (error.response?.data) {
        const apiError = error.response.data;
        if (apiError.errors) {
          Object.entries(apiError.errors).forEach(([field, messages]) => {
            if (Array.isArray(messages) && messages.length > 0) {
              setError(field as keyof ContactFormInputs, {
                type: "server",
                message: messages[0],
              });
            }
          });
          toast.error("Please correct the highlighted errors");
          return;
        }
        toast.error(apiError.message || "Failed to send message");
      } else if (error.request) {
        toast.error("Network error. Please check your connection.");
      } else {
        toast.error("Unexpected error occurred");
      }
    },
  });

  const onSubmit = async (data: ContactFormInputs) => {
    try {
      await mutation.mutateAsync(data);
    } catch (error) {
      console.error("Submission failed:", error);
    }
  };

  return (
    <Box
      component="main"
      sx={{
        minHeight: "100vh",
        py: 6,
        px: 2,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #0d0d0d, #1a1a1a, #262626)",
      }}
    >
      <Box
        maxWidth={900}
        width="100%"
        p={5}
        sx={{
          bgcolor: "rgba(20,20,20,0.95)",
          borderRadius: 3,
          boxShadow: "0 8px 30px rgba(0,0,0,0.8)",
          border: "1px solid rgba(255, 215, 0, 0.2)",
        }}
      >
        <Typography
          variant="h4"
          gutterBottom
          align="center"
          sx={{
            fontWeight: "bold",
            color: "#FFD700",
            textShadow: "0px 0px 8px rgba(255, 215, 0, 0.4)",
            mb: 2,
          }}
        >
          Contact Support
        </Typography>
        <Typography
          variant="body2"
          align="center"
          sx={{ mb: 4, color: "rgba(255,255,255,0.7)" }}
        >
          Got questions about supplements, orders, or gear? Reach out to our
          EliteGainz support team — we’re here to help you succeed.
        </Typography>

        <Box display="grid" gridTemplateColumns={{ xs: "1fr", md: "1fr 1fr" }} gap={4}>
          {/* Left Side - Contact Info */}
          <Box
            sx={{
              bgcolor: "rgba(40,40,40,0.7)",
              borderRadius: 2,
              p: 4,
              border: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            <Typography variant="h6" sx={{ mb: 3, color: "#fff" }}>
              Get in Touch
            </Typography>
            <Box display="flex" alignItems="center" mb={2} gap={2}>
              <Mail className="text-yellow-400" />
              <Typography>support@elitegainz.com</Typography>
            </Box>
            <Box display="flex" alignItems="center" mb={2} gap={2}>
              <Phone className="text-yellow-400" />
              <Typography>+1 (800) 555-GAINZ</Typography>
            </Box>
            <Box display="flex" alignItems="center" gap={2}>
              <MapPin className="text-yellow-400" />
              <Typography>123 Muscle Street, Fit City, USA</Typography>
            </Box>
          </Box>

          {/* Right Side - Contact Form */}
          <Box
            component="form"
            onSubmit={handleSubmit(onSubmit)}
            sx={{
              bgcolor: "rgba(40,40,40,0.7)",
              borderRadius: 2,
              p: 4,
              border: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            <Typography variant="h6" sx={{ mb: 3, color: "#fff" }}>
              Send us a message
            </Typography>

            {/* Name */}
            <Controller
              name="name"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Name"
                  fullWidth
                  margin="normal"
                  error={!!errors.name}
                  helperText={errors.name?.message}
                  disabled={mutation.isPending}
                  InputLabelProps={{ style: { color: "#aaa" } }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      color: "white",
                      "& fieldset": { borderColor: "#444" },
                      "&:hover fieldset": { borderColor: "#FFD700" },
                      "&.Mui-focused fieldset": { borderColor: "#FFD700" },
                    },
                  }}
                />
              )}
            />

            {/* Email */}
            <Controller
              name="email"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Email"
                  type="email"
                  fullWidth
                  margin="normal"
                  error={!!errors.email}
                  helperText={errors.email?.message}
                  disabled={mutation.isPending}
                  InputLabelProps={{ style: { color: "#aaa" } }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      color: "white",
                      "& fieldset": { borderColor: "#444" },
                      "&:hover fieldset": { borderColor: "#FFD700" },
                      "&.Mui-focused fieldset": { borderColor: "#FFD700" },
                    },
                  }}
                />
              )}
            />

            {/* Message */}
            <Controller
              name="message"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Message"
                  fullWidth
                  multiline
                  rows={5}
                  margin="normal"
                  error={!!errors.message}
                  helperText={errors.message?.message}
                  disabled={mutation.isPending}
                  InputLabelProps={{ style: { color: "#aaa" } }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      color: "white",
                      "& fieldset": { borderColor: "#444" },
                      "&:hover fieldset": { borderColor: "#FFD700" },
                      "&.Mui-focused fieldset": { borderColor: "#FFD700" },
                    },
                  }}
                />
              )}
            />

            {/* Submit Button */}
            <Button
              type="submit"
              variant="contained"
              fullWidth
              size="large"
              disabled={mutation.isPending || isSubmitting}
              sx={{
                mt: 3,
                height: 48,
                textTransform: "none",
                fontSize: "1.1rem",
                fontWeight: "bold",
                bgcolor: "#FFD700",
                color: "#1a1a1a",
                "&:hover": { bgcolor: "#FFC107" },
              }}
            >
              {mutation.isPending ? (
                <>
                  <CircularProgress size={20} sx={{ mr: 1, color: "#1a1a1a" }} />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" /> Send Message
                </>
              )}
            </Button>

            {mutation.isError && (
              <Alert severity="error" sx={{ mt: 2 }}>
                Failed to send message. Please try again later.
              </Alert>
            )}
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default ContactPage;

