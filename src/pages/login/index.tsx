// "use client";

// import React, { useState } from "react";
// import {
//   Box,
//   Button,
//   TextField,
//   Typography,
//   CircularProgress,
//   Alert,
//   IconButton,
//   InputAdornment,
//   Link,
//   Divider,
// } from "@mui/material";
// import {
//   Visibility,
//   VisibilityOff,
//   Email as EmailIcon,
//   Lock as LockIcon,
// } from "@mui/icons-material";
// import { AxiosError } from "axios";
// import { useForm, Controller } from "react-hook-form";
// import { yupResolver } from "@hookform/resolvers/yup";
// import * as yup from "yup";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { useMutation } from "@tanstack/react-query";
// import { useSearchParams } from "next/navigation";


// interface LoginFormInputs {
//   email: string;
//   password: string;
// }

// interface LoginResponse {
//   token?: string;
//   message?: string;
//   status?: boolean;
//   data?: {
//     user?: {
//       id: string;
//       email: string;
//       first_name?: string;
//       last_name?: string;
//       name?: string;
//     };
//     token?: string;
//   };
// }

// interface ApiError {
//   message?: string;
//   errors?: Record<string, string[]>;
//   status?: number;
// }


// const schema = yup.object().shape({
//   email: yup
//     .string()
//     .email("Please enter a valid email address")
//     .required("Email is required")
//     .trim()
//     .lowercase(),
//   password: yup
//     .string()
//     .min(6, "Password must be at least 6 characters")
//     .required("Password is required"),
// });
// const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

// const Login: React.FC = () => {
//   const searchParams = useSearchParams();
//   const [showPassword, setShowPassword] = useState(false);

//   const {
//     control,
//     handleSubmit,
//     setError,
//     reset,
//     formState: { errors, isSubmitting },
//   } = useForm<LoginFormInputs>({
//     resolver: yupResolver(schema),
//     defaultValues: {
//       email: "",
//       password: "",
//     },
//     mode: "onBlur",
//   });

//   const Authtoken = (token: string, userData?: any) => {
//     try {
//       localStorage.setItem("token", token);
//       if (userData) {
//         const userProfile = {
//           name:
//             userData.name ||
//             `${userData.first_name || ""} ${userData.last_name || ""}`.trim() ||
//             userData.email?.split("@")[0] ||
//             "User",
//           email: userData.email,
//           id: userData.id,
//         };
//         localStorage.setItem("userData", JSON.stringify(userProfile));
//       }
//       const authData = {
//         token,
//         user: userData || {},
//         timestamp: Date.now(),
//         expiresIn: 24 * 60 * 60 * 1000,
//       };
//       localStorage.setItem("authToken", JSON.stringify(authData));
//       window.dispatchEvent(new CustomEvent("auth-change"));
//     } catch (error) {
//       toast.error("Failed to save login session");
//     }
//   };


//   const mutation = useMutation<
//     LoginResponse,
//     AxiosError<ApiError>,
//     LoginFormInputs
//   >({
//     mutationFn: async (data) => {
//       const response = await axios.post<LoginResponse>(
//         `${API_BASE_URL}/user/signin`,
//         {
//           email: data.email.toLowerCase().trim(),
//           password: data.password,
//         },
//         {
//           timeout: 15000,
//           headers: {
//             "Content-Type": "application/json",
//           },
//         }
//       );
//       return response.data;
//     },
//     onSuccess: (data) => {
//       const token = data.token || data.data?.token;
//       const userData = data.data?.user;
//       if (token) {
//         Authtoken(token, userData);
//         toast.success(data.message || "Login successful!");
//         reset();
//         const redirectTo = searchParams.get("redirect") || "/";
//         setTimeout(() => {
//           window.location.href = redirectTo;
//         }, 500);
//       } else {
//         toast.error("Login failed: No authentication token received");
//       }
//     },
//     onError: (error) => {
//       if (error.response?.data) {
//         const apiError = error.response.data;
//         if (apiError.errors) {
//           Object.entries(apiError.errors).forEach(([field, messages]) => {
//             if (Array.isArray(messages) && messages.length > 0) {
//               setError(field as keyof LoginFormInputs, {
//                 type: "server",
//                 message: messages[0],
//               });
//             }
//           });
//           return;
//         }
//         switch (error.response.status) {
//           case 401:
//             toast.error("Invalid email or password");
//             break;
//           case 403:
//             toast.error("Account is suspended");
//             break;
//           default:
//             toast.error(apiError.message || "Login failed");
//         }
//       } else if (error.request) {
//         toast.error("Network error. Please check your connection.");
//       } else {
//         toast.error("An unexpected error occurred.");
//       }
//     },
//   });

//   const onSubmit = async (data: LoginFormInputs) => {
//     try {
//       await mutation.mutateAsync(data);
//     } catch (error) {}
//   };

//   return (
//     <Box
//       component="main"
//       sx={{
//         minHeight: "100vh",
//         display: "flex",
//         alignItems: "center",
//         justifyContent: "center",

//         background: "linear-gradient(135deg, #0d0d0d, #1a1a1a, #262626)",
//         py: 24,
//       }}
//     >
//       <Box
//         maxWidth={420}
//         width="100%"
//         mx="auto"
//         p={4}
//         sx={{
//           bgcolor: "rgba(20,20,20,0.95)", 
//           borderRadius: 3,
//           boxShadow: "0 8px 30px rgba(0,0,0,0.7)",
//           backdropFilter: "blur(10px)",
//         }}
//       >
//         <Box textAlign="center" mb={4}>
//           <Typography
//             variant="h4"
//             fontWeight="bold"
//             sx={{ color: "#f5d742" }}
//           >
//             Welcome Back
//           </Typography>
//           <Typography variant="body2" sx={{ color: "#ccc" }}>
//             Sign in to your account to continue
//           </Typography>
//         </Box>

//         <form onSubmit={handleSubmit(onSubmit)} noValidate>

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
//                   input: { color: "#fff" },
//                   label: { color: "#aaa" },
//                   "& .MuiOutlinedInput-root": {
//                     "& fieldset": { borderColor: "#444" },
//                     "&:hover fieldset": { borderColor: "#f5d742" },
//                     "&.Mui-focused fieldset": { borderColor: "#f5d742" },
//                   },
//                 }}
//                 InputProps={{
//                   startAdornment: (
//                     <InputAdornment position="start">
//                       <EmailIcon
//                         sx={{
//                           color: errors.email ? "#f44336" : "#f5d742",
//                         }}
//                       />
//                     </InputAdornment>
//                   ),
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
//                 type={showPassword ? "text" : "password"}
//                 fullWidth
//                 margin="normal"
//                 variant="outlined"
//                 error={!!errors.password}
//                 helperText={errors.password?.message}
//                 disabled={mutation.isPending}
//                 sx={{
//                   input: { color: "#fff" },
//                   label: { color: "#aaa" },
//                   "& .MuiOutlinedInput-root": {
//                     "& fieldset": { borderColor: "#444" },
//                     "&:hover fieldset": { borderColor: "#f5d742" },
//                     "&.Mui-focused fieldset": { borderColor: "#f5d742" },
//                   },
//                 }}
//                 InputProps={{
//                   startAdornment: (
//                     <InputAdornment position="start">
//                       <LockIcon
//                         sx={{
//                           color: errors.password ? "#f44336" : "#f5d742",
//                         }}
//                       />
//                     </InputAdornment>
//                   ),
//                   endAdornment: (
//                     <InputAdornment position="end">
//                       <IconButton
//                         onClick={() => setShowPassword((prev) => !prev)}
//                         edge="end"
//                         disabled={mutation.isPending}
//                         sx={{ color: "#f5d742" }}
//                       >
//                         {showPassword ? <VisibilityOff /> : <Visibility />}
//                       </IconButton>
//                     </InputAdornment>
//                   ),
//                 }}
//               />
//             )}
//           />

//           <Box textAlign="right" mb={2}>
//             <Link href="/forgot-password" sx={{ color: "#f5d742" }}>
//               Forgot your password?
//             </Link>
//           </Box>

//           <Button
//             type="submit"
//             variant="contained"
//             fullWidth
//             size="large"
//             disabled={mutation.isPending || isSubmitting}
//             sx={{
//               mt: 2,
//               mb: 2,
//               height: 48,
//               textTransform: "none",
//               fontSize: "1.1rem",
//               bgcolor: "#f5d742",
//               color: "#000",
//               "&:hover": {
//                 bgcolor: "#e6c93c",
//               },
//             }}
//           >
//             {mutation.isPending ? (
//               <>
//                 <CircularProgress size={20} sx={{ mr: 1, color: "#000" }} />
//                 Signing in...
//               </>
//             ) : (
//               "Sign In"
//             )}
//           </Button>

//           {mutation.isError && (
//             <Alert severity="error" sx={{ mb: 2 }}>
//               Login failed. Please check your credentials.
//             </Alert>
//           )}
//         </form>

//         <Divider sx={{ my: 3, borderColor: "#444" }}>
//           <Typography variant="body2" sx={{ color: "#aaa" }}>
//             OR
//           </Typography>
//         </Divider>

//         <Box textAlign="center">
//           <Typography variant="body2" sx={{ color: "#ccc" }}>
//             Don&apos;t have an account?{" "}
//             <Link href="/register" sx={{ color: "#f5d742" }}>
//               Create one here
//             </Link>
//           </Typography>
//         </Box>
//       </Box>
//     </Box>
//   );
// };

// export default Login;





"use client";

import React, { useState } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  CircularProgress,
  Alert,
  IconButton,
  InputAdornment,
  Link,
  Divider,
} from "@mui/material";
import {
  Visibility,
  VisibilityOff,
  Email as EmailIcon,
  Lock as LockIcon,
} from "@mui/icons-material";
import { AxiosError } from "axios";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import axios from "axios";
import toast from "react-hot-toast";
import { useMutation } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";


interface LoginFormInputs {
  email: string;
  password: string;
}

interface LoginResponse {
  token?: string;
  message?: string;
  status?: boolean;
  data?: {
    user?: {
      id: string;
      email: string;
      first_name?: string;
      last_name?: string;
      name?: string;
    };
    token?: string;
  };
}

interface ApiError {
  message?: string;
  errors?: Record<string, string[]>;
  status?: number;
}


const schema = yup.object().shape({
  email: yup
    .string()
    .email("Please enter a valid email address")
    .required("Email is required")
    .trim()
    .lowercase(),
  password: yup
    .string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

const Login: React.FC = () => {
  const searchParams = useSearchParams();
  const [showPassword, setShowPassword] = useState(false);

  const {
    control,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormInputs>({
    resolver: yupResolver(schema),
    defaultValues: {
      email: "",
      password: "",
    },
    mode: "onBlur",
  });

  const BASE_PROFILE_URL = "https://wtsacademy.dedicateddevelopers.us/uploads/user/profile_pic/";

  const Authtoken = (token: string, userData?: any) => {
    try {
      localStorage.setItem("token", token);

      if (userData) {
        const userProfile = {
          name:
            userData.name ||
            `${userData.first_name || ""} ${userData.last_name || ""}`.trim() ||
            userData.email?.split("@")[0] ||
            "User",
          email: userData.email,
          id: userData.id,
          profile_pic: userData.profile_pic
            ? `${BASE_PROFILE_URL}${userData.profile_pic}` 
            : null,
        };

        localStorage.setItem("userData", JSON.stringify(userProfile));
      }

      const authData = {
        token,
        user: userData || {},
        timestamp: Date.now(),
        expiresIn: 24 * 60 * 60 * 1000,
      };
      localStorage.setItem("authToken", JSON.stringify(authData));

      window.dispatchEvent(new CustomEvent("auth-change"));
    } catch (error) {
      toast.error("Failed to save login session");
    }
  };


  const mutation = useMutation<
    LoginResponse,
    AxiosError<ApiError>,
    LoginFormInputs
  >({
    mutationFn: async (data) => {
      const response = await axios.post<LoginResponse>(
        `${API_BASE_URL}/user/signin`,
        {
          email: data.email.toLowerCase().trim(),
          password: data.password,
        },
        {
          timeout: 15000,
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      return response.data;
    },
    onSuccess: (data) => {
      const token = data.token || data.data?.token;
      const userData = data.data?.user;
      if (token) {
        Authtoken(token, userData);
        toast.success(data.message || "Login successful!");
        reset();
        const redirectTo = searchParams.get("redirect") || "/";
        setTimeout(() => {
          window.location.href = redirectTo;
        }, 500);
      } else {
        toast.error("Login failed: No authentication token received");
      }
    },
    onError: (error) => {
      if (error.response?.data) {
        const apiError = error.response.data;
        if (apiError.errors) {
          Object.entries(apiError.errors).forEach(([field, messages]) => {
            if (Array.isArray(messages) && messages.length > 0) {
              setError(field as keyof LoginFormInputs, {
                type: "server",
                message: messages[0],
              });
            }
          });
          return;
        }
        switch (error.response.status) {
          case 401:
            toast.error("Invalid email or password");
            break;
          case 403:
            toast.error("Account is suspended");
            break;
          default:
            toast.error(apiError.message || "Login failed");
        }
      } else if (error.request) {
        toast.error("Network error. Please check your connection.");
      } else {
        toast.error("An unexpected error occurred.");
      }
    },
  });

  const onSubmit = async (data: LoginFormInputs) => {
    try {
      await mutation.mutateAsync(data);
    } catch (error) { }
  };

  return (
    <Box
      component="main"
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",

        background: "linear-gradient(135deg, #0d0d0d, #1a1a1a, #262626)",
        py: 24,
      }}
    >
      <Box
        maxWidth={420}
        width="100%"
        mx="auto"
        p={4}
        sx={{
          bgcolor: "rgba(20,20,20,0.95)",
          borderRadius: 3,
          boxShadow: "0 8px 30px rgba(0,0,0,0.7)",
          backdropFilter: "blur(10px)",
        }}
      >
        <Box textAlign="center" mb={4}>
          <Typography
            variant="h4"
            fontWeight="bold"
            sx={{ color: "#f5d742" }}
          >
            Welcome Back
          </Typography>
          <Typography variant="body2" sx={{ color: "#ccc" }}>
            Sign in to your account to continue
          </Typography>
        </Box>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>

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
                  input: { color: "#fff" },
                  label: { color: "#aaa" },
                  "& .MuiOutlinedInput-root": {
                    "& fieldset": { borderColor: "#444" },
                    "&:hover fieldset": { borderColor: "#f5d742" },
                    "&.Mui-focused fieldset": { borderColor: "#f5d742" },
                  },
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailIcon
                        sx={{
                          color: errors.email ? "#f44336" : "#f5d742",
                        }}
                      />
                    </InputAdornment>
                  ),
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
                type={showPassword ? "text" : "password"}
                fullWidth
                margin="normal"
                variant="outlined"
                error={!!errors.password}
                helperText={errors.password?.message}
                disabled={mutation.isPending}
                sx={{
                  input: { color: "#fff" },
                  label: { color: "#aaa" },
                  "& .MuiOutlinedInput-root": {
                    "& fieldset": { borderColor: "#444" },
                    "&:hover fieldset": { borderColor: "#f5d742" },
                    "&.Mui-focused fieldset": { borderColor: "#f5d742" },
                  },
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockIcon
                        sx={{
                          color: errors.password ? "#f44336" : "#f5d742",
                        }}
                      />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword((prev) => !prev)}
                        edge="end"
                        disabled={mutation.isPending}
                        sx={{ color: "#f5d742" }}
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
            )}
          />

          <Box textAlign="right" mb={2}>
            <Link href="/forgot-password" sx={{ color: "#f5d742" }}>
              Forgot your password?
            </Link>
          </Box>

          <Button
            type="submit"
            variant="contained"
            fullWidth
            size="large"
            disabled={mutation.isPending || isSubmitting}
            sx={{
              mt: 2,
              mb: 2,
              height: 48,
              textTransform: "none",
              fontSize: "1.1rem",
              bgcolor: "#f5d742",
              color: "#000",
              "&:hover": {
                bgcolor: "#e6c93c",
              },
            }}
          >
            {mutation.isPending ? (
              <>
                <CircularProgress size={20} sx={{ mr: 1, color: "#000" }} />
                Signing in...
              </>
            ) : (
              "Sign In"
            )}
          </Button>

          {mutation.isError && (
            <Alert severity="error" sx={{ mb: 2 }}>
              Login failed. Please check your credentials.
            </Alert>
          )}
        </form>

        <Divider sx={{ my: 3, borderColor: "#444" }}>
          <Typography variant="body2" sx={{ color: "#aaa" }}>
            OR
          </Typography>
        </Divider>

        <Box textAlign="center">
          <Typography variant="body2" sx={{ color: "#ccc" }}>
            Don&apos;t have an account?{" "}
            <Link href="/register" sx={{ color: "#f5d742" }}>
              Create one here
            </Link>
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default Login;
