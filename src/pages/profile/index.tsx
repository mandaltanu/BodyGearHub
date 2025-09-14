"use client";

import React from "react";
import {
  Box,
  Button,
  Typography,
  Avatar,
  Card,
  CardContent,
  Chip,
  Divider,
} from "@mui/material";
import { useRouter } from "next/navigation";
import { useUserProfile } from "@/hooks/useUserProfile";
import {
  Edit,
  Logout,
  Person,
  Shield,
  Badge,
} from "@mui/icons-material";

const ProfilePage: React.FC = () => {
  const router = useRouter();
  const { userProfile, isLoading, error, logout, formatDate, getInitials } =
    useUserProfile();

  if (isLoading) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
        }}
      >
        <Typography variant="h6">Loading profile...</Typography>
      </Box>
    );
  }

  if (error || !userProfile) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          gap: 2,
          bgcolor: "#000",
        }}
      >
        <Typography color="error" variant="h6">
          Failed to load profile
        </Typography>
        <Button variant="outlined" onClick={logout}>
          Logout
        </Button>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#000,#111)",
      }}
    >
      
      <Box
        sx={{
          position: "relative",
          background: "linear-gradient(135deg,#000,#111)",
          height: 200,
        }}
      >
        <Avatar
          src={userProfile.profilepic}
          sx={{
            width: 120,
            height: 120,
            border: "4px solid #fff",
            position: "absolute",
            bottom: -60,
            left: "50%",
            transform: "translateX(-50%)",
            boxShadow: "0 0 25px rgba(255,255,255,0.3)",
            fontWeight: 700,
            fontSize: "2rem",
            bgcolor: "#222",
            color: "#fff",
          }}
        >
          {!userProfile.profilepic &&
            getInitials(userProfile.first_name, userProfile.last_name)}
        </Avatar>
      </Box>

      
      <Box sx={{ mt: 10, px: 3, maxWidth: 1000, mx: "auto" }}>
        
        <Box sx={{ textAlign: "center", mb: 4 }}>
          <Typography
            variant="h4"
            sx={{ fontWeight: 700, color: "#fff", mb: 1 }}
          >
            {userProfile.first_name} {userProfile.last_name}
          </Typography>
          <Chip
            label={userProfile.role || "Member"}
            icon={<Badge />}
            sx={{
              background: "rgba(255,255,255,0.1)",
              color: "#fff",
              border: "1px solid rgba(255,255,255,0.2)",
              fontWeight: 600,
            }}
          />
        </Box>

        
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr 1fr" },
            gap: 3,
          }}
        >
         
          <Card
            sx={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 3,
            }}
          >
            <CardContent>
              <Typography
                variant="h6"
                sx={{ mb: 2, color: "#fff", fontWeight: 600 }}
              >
                Personal Info
              </Typography>
              <Typography color="white">
                <Person fontSize="small" /> {userProfile.email}
              </Typography>
            </CardContent>
          </Card>

          
          <Card
            sx={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 3,
            }}
          >
            <CardContent>
              <Typography
                variant="h6"
                sx={{ mb: 2, color: "#fff", fontWeight: 600 }}
              >
                Account
              </Typography>
              <Typography color="white" fontFamily="monospace">
                ID: {userProfile._id}
              </Typography>
              <Typography color="white" fontSize="0.9rem">
                Updated: {formatDate(userProfile.updatedAt)}
              </Typography>
            </CardContent>
          </Card>

          
          <Card
            sx={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 3,
            }}
          >
            <CardContent>
              <Typography
                variant="h6"
                sx={{ mb: 2, color: "#fff", fontWeight: 600 }}
              >
                Status
              </Typography>
              {userProfile.isVerified ? (
                <Chip
                  label="Verified"
                  icon={<Shield />}
                  sx={{
                    background: "rgba(34,197,94,0.15)",
                    color: "#22c55e",
                    border: "1px solid rgba(34,197,94,0.3)",
                  }}
                />
              ) : (
                <Chip
                  label="Not Verified"
                  color="warning"
                  sx={{ fontWeight: 600 }}
                />
              )}
            </CardContent>
          </Card>
        </Box>

        
        <Divider sx={{ my: 4, borderColor: "rgba(255,255,255,0.1)" }} />
        <Box sx={{ display: "flex", gap: 2, justifyContent: "center" }}>
          <Button
            variant="contained"
            startIcon={<Edit />}
            sx={{
              background: "#fff",
              color: "#000",
              fontWeight: 600,
              "&:hover": {
                background: "rgba(255,255,255,0.85)",
              },
            }}
            onClick={() => router.push("/profile/edit")}
          >
            Edit Profile
          </Button>
          <Button
            variant="outlined"
            startIcon={<Logout />}
            onClick={logout}
            sx={{
              color: "#ef4444",
              borderColor: "rgba(239,68,68,0.5)",
              "&:hover": {
                borderColor: "#ef4444",
                background: "rgba(239,68,68,0.1)",
              },
            }}
          >
            Logout
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default ProfilePage;
