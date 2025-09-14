// "use client";

// import React from "react";
// import {
//   Box,
//   Button,
//   TextField,
//   Typography,
//   CircularProgress,
//   Input,
//   Alert,
//   FormHelperText,
// } from "@mui/material";
// import { useForm, Controller } from "react-hook-form";
// import { yupResolver } from "@hookform/resolvers/yup";
// import * as yup from "yup";
// import axios, { AxiosError } from "axios";
// import toast from "react-hot-toast";
// import { useMutation } from "@tanstack/react-query";
// import { useRouter } from "next/navigation";


// interface RegisterFormInputs {
//   first_name: string;
//   last_name: string;
//   email: string;
//   password: string;
//   profile_pic: FileList | null;
// }

// interface ApiResponse {
//   token?: string;
//   message?: string;
//   status?: boolean;
//   data?: unknown;
// }

// interface ApiError {
//   message?: string;
//   errors?: Record<string, string[]>;
//   status?: number;
// }


// const schema: yup.ObjectSchema<RegisterFormInputs> = yup.object({
//   first_name: yup
//     .string()
//     .trim()
//     .min(2, "First name must be at least 2 characters")
//     .max(50, "First name must be less than 50 characters")
//     .matches(/^[a-zA-Z\s]+$/, "First name can only contain letters")
//     .required("First name is required"),

//   last_name: yup
//     .string()
//     .trim()
//     .min(2, "Last name must be at least 2 characters")
//     .max(50, "Last name must be less than 50 characters")
//     .matches(/^[a-zA-Z\s]+$/, "Last name can only contain letters")
//     .required("Last name is required"),

//   email: yup
//     .string()
//     .email("Please enter a valid email address")
//     .required("Email is required"),

//   password: yup
//     .string()
//     .min(8, "Password must be at least 8 characters")
//     .matches(
//       /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
//       "Password must contain at least one uppercase letter, one lowercase letter, and one number"
//     )
//     .required("Password is required"),

//   profile_pic: yup
//     .mixed<FileList>()
//     .nullable()
//     .defined()
//     .test("required", "Profile picture is required", (value) => {
//       return value instanceof FileList && value.length > 0;
//     })
//     .test("fileSize", "File size must be less than 5MB", (value) => {
//       if (!(value instanceof FileList) || value.length === 0) return true;
//       return value[0].size <= 5 * 1024 * 1024;
//     })
//     .test("fileType", "Only image files are allowed", (value) => {
//       if (!(value instanceof FileList) || value.length === 0) return true;
//       const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
//       return allowedTypes.includes(value[0].type);
//     }),
// });


// const API_BASE_URL = "https://wtsacademy.dedicateddevelopers.us/api";
// const MAX_FILE_SIZE = 5 * 1024 * 1024;
// const ALLOWED_FILE_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];

// const RegisterForm: React.FC = () => {
//   const router = useRouter();

//   const {
//     control,
//     handleSubmit,
//     reset,
//     setError,
//     formState: { errors, isSubmitting },
//   } = useForm<RegisterFormInputs>({
//     resolver: yupResolver(schema),
//     defaultValues: {
//       first_name: "",
//       last_name: "",
//       email: "",
//       password: "",
//       profile_pic: null,
//     },
//   });

//   const storeToken = (token: string) => {
//     if (typeof window !== "undefined") {
//       try {
//         const tokenData = {
//           token,
//           timestamp: Date.now(),
//           expiresIn: 24 * 60 * 60 * 1000,
//         };
//         localStorage.setItem("authToken", JSON.stringify(tokenData));
//       } catch (error) {
//         console.error("Failed to store token:", error);
//         toast.error("Failed to save authentication data");
//       }
//     }
//   };

//   const mutation = useMutation<ApiResponse, AxiosError<ApiError>, RegisterFormInputs>({
//     mutationFn: async (formData) => {
//       if (formData.profile_pic && formData.profile_pic.length > 0) {
//         const file = formData.profile_pic[0];

//         if (file.size > MAX_FILE_SIZE) {
//           throw new Error("File size must be less than 5MB");
//         }

//         if (!ALLOWED_FILE_TYPES.includes(file.type)) {
//           throw new Error("Only JPEG, PNG, and WebP images are allowed");
//         }
//       }

//       const payload = new FormData();
//       payload.append("first_name", formData.first_name.trim());
//       payload.append("last_name", formData.last_name.trim());
//       payload.append("email", formData.email.toLowerCase().trim());
//       payload.append("password", formData.password);

//       if (formData.profile_pic && formData.profile_pic.length > 0) {
//         payload.append("profile_pic", formData.profile_pic[0]);
//       }

//       const response = await axios.post<ApiResponse>(
//         `${API_BASE_URL}/user/signup`,
//         payload,
//         {
//           headers: {
//             "Content-Type": "multipart/form-data",
//           },
//           timeout: 30000,
//         }
//       );

//       return response.data;
//     },

//     // onSuccess: (data) => {
//     //   if (data.token) {
//     //     storeToken(data.token);
//     //   }

//     //   if (data.data && typeof data.data === "object") {
//     //     const userData = data.data as any;
//     //     const userProfile = {
//     //       name:
//     //         `${userData.first_name || ""} ${userData.last_name || ""}`.trim() ||
//     //         userData.email?.split("@")[0],
//     //       email: userData.email,
//     //       id: userData.id,
//     //       profile_pic: userData.profile_pic || null,
//     //     };
//     //     localStorage.setItem("userData", JSON.stringify(userProfile));
//     //   }

//     //   toast.success(data.message || "Registration successful!");
//     //   reset();

//     //   setTimeout(() => {
//     //     router.push("/login");
//     //   }, 1000);
//     // },

//     onSuccess: (data) => {
//       if (!data.status) {
//         toast.error(data.message || "Registration failed");
//         return; 
//       }

//       if (data.token) {
//         storeToken(data.token);
//       }

//       if (data.data && typeof data.data === "object") {
//         const userData = data.data as any;
//         const userProfile = {
//           name: `${userData.first_name || ""} ${userData.last_name || ""}`.trim() ||
//             userData.email?.split("@")[0],
//           email: userData.email,
//           id: userData.id,
//           profile_pic: userData.profile_pic || null,
//         };
//         localStorage.setItem("userData", JSON.stringify(userProfile));
//       }

//       toast.success(data.message || "Registration successful!");
//       reset();

//       setTimeout(() => {
//         router.push("/login");
//       }, 1000);
//     },


//     onError: (error) => {
//       console.error("Registration error:", error);

//       if (error.response?.data) {
//         const apiError = error.response.data;

//         if (apiError.errors) {
//           Object.entries(apiError.errors).forEach(([field, messages]) => {
//             if (Array.isArray(messages) && messages.length > 0) {
//               setError(field as keyof RegisterFormInputs, {
//                 type: "server",
//                 message: messages[0],
//               });
//             }
//           });
//           toast.error("Please check the form for errors");
//           return;
//         }

//         const errorMessage = apiError.message || "Registration failed";
//         toast.error(errorMessage);
//       } else if (error.request) {
//         toast.error("Network error. Please check your internet connection and try again.");
//       } else {
//         toast.error(error.message || "An unexpected error occurred");
//       }
//     },
//   });

//   const onSubmit = async (data: RegisterFormInputs) => {
//     try {
//       await mutation.mutateAsync(data);
//     } catch (error) {
//       console.error("Form submission error:", error);
//     }
//   };

//   return (
//     <Box
//       component="main"
//       sx={{
//         minHeight: "100vh",
//         display: "flex",
//         alignItems: "center",
//         justifyContent: "center",
//         background: "linear-gradient(135deg, #1a1a1a, #0d0d0d)",
//         py: 6,
//         px: 2,
//       }}
//     >
//       <Box
//         maxWidth={600}
//         width="100%"
//         p={5}
//         sx={{
//           bgcolor: "rgba(30,30,30,0.95)",
//           borderRadius: 3,
//           boxShadow: "0 8px 30px rgba(0,0,0,0.8)",
//           border: "1px solid rgba(255, 215, 0, 0.2)",
//         }}
//       >
//         <Typography
//           variant="h4"
//           gutterBottom
//           align="center"
//           sx={{
//             mb: 2,
//             fontWeight: "bold",
//             color: "#FFD700",
//             textShadow: "0px 0px 8px rgba(255, 215, 0, 0.4)",
//           }}
//         >
//           Register Account
//         </Typography>

//         <Typography
//           variant="body2"
//           align="center"
//           sx={{ mb: 4, color: "rgba(255,255,255,0.7)" }}
//         >
//           Please fill in all fields to create your account
//         </Typography>

//         <form onSubmit={handleSubmit(onSubmit)} noValidate>

//           <Controller
//             name="first_name"
//             control={control}
//             render={({ field }) => (
//               <TextField
//                 {...field}
//                 label="First Name"
//                 fullWidth
//                 margin="normal"
//                 variant="outlined"
//                 error={!!errors.first_name}
//                 helperText={errors.first_name?.message}
//                 disabled={mutation.isPending}
//                 sx={{
//                   "& .MuiOutlinedInput-root": {
//                     color: "white",
//                     "& fieldset": { borderColor: "rgba(255,255,255,0.2)" },
//                     "&:hover fieldset": { borderColor: "#FFD700" },
//                     "&.Mui-focused fieldset": { borderColor: "#FFD700" },
//                   },
//                   "& .MuiInputLabel-root": { color: "rgba(255,255,255,0.6)" },
//                 }}
//               />
//             )}
//           />


//           <Controller
//             name="last_name"
//             control={control}
//             render={({ field }) => (
//               <TextField
//                 {...field}
//                 label="Last Name"
//                 fullWidth
//                 margin="normal"
//                 variant="outlined"
//                 error={!!errors.last_name}
//                 helperText={errors.last_name?.message}
//                 disabled={mutation.isPending}
//                 sx={{
//                   "& .MuiOutlinedInput-root": {
//                     color: "white",
//                     "& fieldset": { borderColor: "rgba(255,255,255,0.2)" },
//                     "&:hover fieldset": { borderColor: "#FFD700" },
//                     "&.Mui-focused fieldset": { borderColor: "#FFD700" },
//                   },
//                   "& .MuiInputLabel-root": { color: "rgba(255,255,255,0.6)" },
//                 }}
//               />
//             )}
//           />


//           <Controller
//             name="email"
//             control={control}
//             render={({ field }) => (
//               <TextField
//                 {...field}
//                 label="Email Address"
//                 type="email"
//                 fullWidth
//                 margin="normal"
//                 variant="outlined"
//                 error={!!errors.email}
//                 helperText={errors.email?.message}
//                 disabled={mutation.isPending}
//                 sx={{
//                   "& .MuiOutlinedInput-root": {
//                     color: "white",
//                     "& fieldset": { borderColor: "rgba(255,255,255,0.2)" },
//                     "&:hover fieldset": { borderColor: "#FFD700" },
//                     "&.Mui-focused fieldset": { borderColor: "#FFD700" },
//                   },
//                   "& .MuiInputLabel-root": { color: "rgba(255,255,255,0.6)" },
//                 }}
//               />
//             )}
//           />


//           <Controller
//             name="password"
//             control={control}
//             render={({ field }) => (
//               <TextField
//                 {...field}
//                 label="Password"
//                 type="password"
//                 fullWidth
//                 margin="normal"
//                 variant="outlined"
//                 error={!!errors.password}
//                 helperText={
//                   errors.password?.message ||
//                   "Must be at least 8 characters with uppercase, lowercase, and number"
//                 }
//                 disabled={mutation.isPending}
//                 sx={{
//                   "& .MuiOutlinedInput-root": {
//                     color: "white",
//                     "& fieldset": { borderColor: "rgba(255,255,255,0.2)" },
//                     "&:hover fieldset": { borderColor: "#FFD700" },
//                     "&.Mui-focused fieldset": { borderColor: "#FFD700" },
//                   },
//                   "& .MuiInputLabel-root": { color: "rgba(255,255,255,0.6)" },
//                 }}
//               />
//             )}
//           />


//           <Box sx={{ mt: 2, mb: 1 }}>
//             <Typography variant="body2" sx={{ color: "#FFD700" }}>
//               Profile Picture *
//             </Typography>
//             <Controller
//               name="profile_pic"
//               control={control}
//               render={({ field: { onChange, name } }) => (
//                 <Input
//                   id="profile-pic-input"
//                   name={name}
//                   type="file"
//                   fullWidth
//                   inputProps={{
//                     accept: "image/jpeg,image/jpg,image/png,image/webp",
//                   }}
//                   onChange={(e) => {
//                     const target = e.target as HTMLInputElement;
//                     onChange(target.files);
//                   }}
//                   disabled={mutation.isPending}
//                   sx={{
//                     mt: 1,
//                     color: "white",
//                     "&::-webkit-file-upload-button": {
//                       backgroundColor: "#FFD700",
//                       border: "none",
//                       borderRadius: "6px",
//                       padding: "6px 12px",
//                       fontWeight: "bold",
//                       cursor: "pointer",
//                     },
//                   }}
//                 />
//               )}
//             />
//             {errors.profile_pic && (
//               <FormHelperText error>{errors.profile_pic.message}</FormHelperText>
//             )}
//             {!errors.profile_pic && (
//               <FormHelperText sx={{ color: "rgba(255,255,255,0.6)" }}>
//                 Max size: 5MB. Allowed formats: JPEG, PNG, WebP
//               </FormHelperText>
//             )}
//           </Box>


//           <Button
//             type="submit"
//             variant="contained"
//             fullWidth
//             size="large"
//             sx={{
//               mt: 3,
//               mb: 2,
//               height: 48,
//               textTransform: "none",
//               fontSize: "1.1rem",
//               fontWeight: "bold",
//               bgcolor: "#FFD700",
//               color: "#1a1a1a",
//               "&:hover": { bgcolor: "#FFC107" },
//               boxShadow: "0 4px 12px rgba(255, 215, 0, 0.4)",
//             }}
//             disabled={mutation.isPending || isSubmitting}
//           >
//             {mutation.isPending ? (
//               <>
//                 <CircularProgress size={20} sx={{ mr: 1, color: "#1a1a1a" }} />
//                 Creating Account...
//               </>
//             ) : (
//               "Create Account"
//             )}
//           </Button>

//           {mutation.isError && (
//             <Alert
//               severity="error"
//               sx={{ mt: 2, bgcolor: "#2e2e2e", color: "#FF6B6B" }}
//             >
//               Registration failed. Please check your information and try again.
//             </Alert>
//           )}
//         </form>

//         <Typography
//           variant="body2"
//           align="center"
//           sx={{ mt: 3, color: "rgba(255,255,255,0.7)" }}
//         >
//           Already have an account?{" "}
//           <Button
//             variant="text"
//             onClick={() => router.push("/login")}
//             sx={{
//               textTransform: "none",
//               color: "#FFD700",
//               "&:hover": { color: "#FFC107" },
//             }}
//           >
//             Sign In
//           </Button>
//         </Typography>
//       </Box>
//     </Box>
//   );
// };

// export default RegisterForm;







"use client";

import React from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  CircularProgress,
  Input,
  Alert,
  FormHelperText,
} from "@mui/material";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import axios, { AxiosError } from "axios";
import toast from "react-hot-toast";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";


interface RegisterFormInputs {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  profile_pic: FileList | null;
}

interface ApiResponse {
  token?: string;
  message?: string;
  status?: boolean;
  data?: unknown;
}

interface ApiError {
  message?: string;
  errors?: Record<string, string[]>;
  status?: number;
}


const schema: yup.ObjectSchema<RegisterFormInputs> = yup.object({
  first_name: yup
    .string()
    .trim()
    .min(2, "First name must be at least 2 characters")
    .max(50, "First name must be less than 50 characters")
    .matches(/^[a-zA-Z\s]+$/, "First name can only contain letters")
    .required("First name is required"),

  last_name: yup
    .string()
    .trim()
    .min(2, "Last name must be at least 2 characters")
    .max(50, "Last name must be less than 50 characters")
    .matches(/^[a-zA-Z\s]+$/, "Last name can only contain letters")
    .required("Last name is required"),

  email: yup
    .string()
    .email("Please enter a valid email address")
    .required("Email is required"),

  password: yup
    .string()
    .min(8, "Password must be at least 8 characters")
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      "Password must contain at least one uppercase letter, one lowercase letter, and one number"
    )
    .required("Password is required"),

  profile_pic: yup
    .mixed<FileList>()
    .nullable()
    .defined()
    .test("required", "Profile picture is required", (value) => {
      return value instanceof FileList && value.length > 0;
    })
    .test("fileSize", "File size must be less than 5MB", (value) => {
      if (!(value instanceof FileList) || value.length === 0) return true;
      return value[0].size <= 5 * 1024 * 1024;
    })
    .test("fileType", "Only image files are allowed", (value) => {
      if (!(value instanceof FileList) || value.length === 0) return true;
      const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
      return allowedTypes.includes(value[0].type);
    }),
});


const API_BASE_URL = "https://wtsacademy.dedicateddevelopers.us/api";
const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_FILE_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];

const RegisterForm: React.FC = () => {
  const router = useRouter();

  const {
    control,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormInputs>({
    resolver: yupResolver(schema),
    defaultValues: {
      first_name: "",
      last_name: "",
      email: "",
      password: "",
      profile_pic: null,
    },
  });

  const storeToken = (token: string) => {
    if (typeof window !== "undefined") {
      try {
        const tokenData = {
          token,
          timestamp: Date.now(),
          expiresIn: 24 * 60 * 60 * 1000,
        };
        localStorage.setItem("authToken", JSON.stringify(tokenData));
      } catch (error) {
        console.error("Failed to store token:", error);
        toast.error("Failed to save authentication data");
      }
    }
  };

  const mutation = useMutation<ApiResponse, AxiosError<ApiError>, RegisterFormInputs>({
    mutationFn: async (formData) => {
      if (formData.profile_pic && formData.profile_pic.length > 0) {
        const file = formData.profile_pic[0];

        if (file.size > MAX_FILE_SIZE) {
          throw new Error("File size must be less than 5MB");
        }

        if (!ALLOWED_FILE_TYPES.includes(file.type)) {
          throw new Error("Only JPEG, PNG, and WebP images are allowed");
        }
      }

      const payload = new FormData();
      payload.append("first_name", formData.first_name.trim());
      payload.append("last_name", formData.last_name.trim());
      payload.append("email", formData.email.toLowerCase().trim());
      payload.append("password", formData.password);

      if (formData.profile_pic && formData.profile_pic.length > 0) {
        payload.append("profile_pic", formData.profile_pic[0]);
      }

      const response = await axios.post<ApiResponse>(
        `${API_BASE_URL}/user/signup`,
        payload,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          timeout: 30000,
        }
      );

      return response.data;
    },

    // onSuccess: (data) => {
    //   if (data.token) {
    //     storeToken(data.token);
    //   }

    //   if (data.data && typeof data.data === "object") {
    //     const userData = data.data as any;
    //     const userProfile = {
    //       name:
    //         `${userData.first_name || ""} ${userData.last_name || ""}`.trim() ||
    //         userData.email?.split("@")[0],
    //       email: userData.email,
    //       id: userData.id,
    //       profile_pic: userData.profile_pic || null,
    //     };
    //     localStorage.setItem("userData", JSON.stringify(userProfile));
    //   }

    //   toast.success(data.message || "Registration successful!");
    //   reset();

    //   setTimeout(() => {
    //     router.push("/login");
    //   }, 1000);
    // },

    onSuccess: (data) => {
      if (!data.status) {
        toast.error(data.message || "Registration failed");
        return;
      }

      if (data.token) {
        storeToken(data.token);
      }

      const BASE_PROFILE_URL = "https://wtsacademy.dedicateddevelopers.us/uploads/user/profile_pic/";

      if (data.data && typeof data.data === "object") {
        const userData = data.data as any;
        const userProfile = {
          name:
            `${userData.first_name || ""} ${userData.last_name || ""}`.trim() ||
            userData.email?.split("@")[0],
          email: userData.email,
          id: userData.id,
          profile_pic: userData.profile_pic
            ? `${BASE_PROFILE_URL}${userData.profile_pic}` // ✅ full URL
            : null,
        };
        localStorage.setItem("userData", JSON.stringify(userProfile));
      }


      toast.success(data.message || "Registration successful!");
      reset();

      setTimeout(() => {
        router.push("/login");
      }, 1000);
    },


    onError: (error) => {
      console.error("Registration error:", error);

      if (error.response?.data) {
        const apiError = error.response.data;

        if (apiError.errors) {
          Object.entries(apiError.errors).forEach(([field, messages]) => {
            if (Array.isArray(messages) && messages.length > 0) {
              setError(field as keyof RegisterFormInputs, {
                type: "server",
                message: messages[0],
              });
            }
          });
          toast.error("Please check the form for errors");
          return;
        }

        const errorMessage = apiError.message || "Registration failed";
        toast.error(errorMessage);
      } else if (error.request) {
        toast.error("Network error. Please check your internet connection and try again.");
      } else {
        toast.error(error.message || "An unexpected error occurred");
      }
    },
  });

  const onSubmit = async (data: RegisterFormInputs) => {
    try {
      await mutation.mutateAsync(data);
    } catch (error) {
      console.error("Form submission error:", error);
    }
  };

  return (
    <Box
      component="main"
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #1a1a1a, #0d0d0d)",
        py: 6,
        px: 2,
      }}
    >
      <Box
        maxWidth={600}
        width="100%"
        p={5}
        sx={{
          bgcolor: "rgba(30,30,30,0.95)",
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
            mb: 2,
            fontWeight: "bold",
            color: "#FFD700",
            textShadow: "0px 0px 8px rgba(255, 215, 0, 0.4)",
          }}
        >
          Register Account
        </Typography>

        <Typography
          variant="body2"
          align="center"
          sx={{ mb: 4, color: "rgba(255,255,255,0.7)" }}
        >
          Please fill in all fields to create your account
        </Typography>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>

          <Controller
            name="first_name"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="First Name"
                fullWidth
                margin="normal"
                variant="outlined"
                error={!!errors.first_name}
                helperText={errors.first_name?.message}
                disabled={mutation.isPending}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    color: "white",
                    "& fieldset": { borderColor: "rgba(255,255,255,0.2)" },
                    "&:hover fieldset": { borderColor: "#FFD700" },
                    "&.Mui-focused fieldset": { borderColor: "#FFD700" },
                  },
                  "& .MuiInputLabel-root": { color: "rgba(255,255,255,0.6)" },
                }}
              />
            )}
          />


          <Controller
            name="last_name"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Last Name"
                fullWidth
                margin="normal"
                variant="outlined"
                error={!!errors.last_name}
                helperText={errors.last_name?.message}
                disabled={mutation.isPending}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    color: "white",
                    "& fieldset": { borderColor: "rgba(255,255,255,0.2)" },
                    "&:hover fieldset": { borderColor: "#FFD700" },
                    "&.Mui-focused fieldset": { borderColor: "#FFD700" },
                  },
                  "& .MuiInputLabel-root": { color: "rgba(255,255,255,0.6)" },
                }}
              />
            )}
          />


          <Controller
            name="email"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Email Address"
                type="email"
                fullWidth
                margin="normal"
                variant="outlined"
                error={!!errors.email}
                helperText={errors.email?.message}
                disabled={mutation.isPending}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    color: "white",
                    "& fieldset": { borderColor: "rgba(255,255,255,0.2)" },
                    "&:hover fieldset": { borderColor: "#FFD700" },
                    "&.Mui-focused fieldset": { borderColor: "#FFD700" },
                  },
                  "& .MuiInputLabel-root": { color: "rgba(255,255,255,0.6)" },
                }}
              />
            )}
          />


          <Controller
            name="password"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Password"
                type="password"
                fullWidth
                margin="normal"
                variant="outlined"
                error={!!errors.password}
                helperText={
                  errors.password?.message ||
                  "Must be at least 8 characters with uppercase, lowercase, and number"
                }
                disabled={mutation.isPending}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    color: "white",
                    "& fieldset": { borderColor: "rgba(255,255,255,0.2)" },
                    "&:hover fieldset": { borderColor: "#FFD700" },
                    "&.Mui-focused fieldset": { borderColor: "#FFD700" },
                  },
                  "& .MuiInputLabel-root": { color: "rgba(255,255,255,0.6)" },
                }}
              />
            )}
          />


          <Box sx={{ mt: 2, mb: 1 }}>
            <Typography variant="body2" sx={{ color: "#FFD700" }}>
              Profile Picture *
            </Typography>
            <Controller
              name="profile_pic"
              control={control}
              render={({ field: { onChange, name } }) => (
                <Input
                  id="profile-pic-input"
                  name={name}
                  type="file"
                  fullWidth
                  inputProps={{
                    accept: "image/jpeg,image/jpg,image/png,image/webp",
                  }}
                  onChange={(e) => {
                    const target = e.target as HTMLInputElement;
                    onChange(target.files);
                  }}
                  disabled={mutation.isPending}
                  sx={{
                    mt: 1,
                    color: "white",
                    "&::-webkit-file-upload-button": {
                      backgroundColor: "#FFD700",
                      border: "none",
                      borderRadius: "6px",
                      padding: "6px 12px",
                      fontWeight: "bold",
                      cursor: "pointer",
                    },
                  }}
                />
              )}
            />
            {errors.profile_pic && (
              <FormHelperText error>{errors.profile_pic.message}</FormHelperText>
            )}
            {!errors.profile_pic && (
              <FormHelperText sx={{ color: "rgba(255,255,255,0.6)" }}>
                Max size: 5MB. Allowed formats: JPEG, PNG, WebP
              </FormHelperText>
            )}
          </Box>


          <Button
            type="submit"
            variant="contained"
            fullWidth
            size="large"
            sx={{
              mt: 3,
              mb: 2,
              height: 48,
              textTransform: "none",
              fontSize: "1.1rem",
              fontWeight: "bold",
              bgcolor: "#FFD700",
              color: "#1a1a1a",
              "&:hover": { bgcolor: "#FFC107" },
              boxShadow: "0 4px 12px rgba(255, 215, 0, 0.4)",
            }}
            disabled={mutation.isPending || isSubmitting}
          >
            {mutation.isPending ? (
              <>
                <CircularProgress size={20} sx={{ mr: 1, color: "#1a1a1a" }} />
                Creating Account...
              </>
            ) : (
              "Create Account"
            )}
          </Button>

          {mutation.isError && (
            <Alert
              severity="error"
              sx={{ mt: 2, bgcolor: "#2e2e2e", color: "#FF6B6B" }}
            >
              Registration failed. Please check your information and try again.
            </Alert>
          )}
        </form>

        <Typography
          variant="body2"
          align="center"
          sx={{ mt: 3, color: "rgba(255,255,255,0.7)" }}
        >
          Already have an account?{" "}
          <Button
            variant="text"
            onClick={() => router.push("/login")}
            sx={{
              textTransform: "none",
              color: "#FFD700",
              "&:hover": { color: "#FFC107" },
            }}
          >
            Sign In
          </Button>
        </Typography>
      </Box>
    </Box>
  );
};

export default RegisterForm;
