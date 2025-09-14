import React from "react";
import { Box, Container, Typography, Button } from "@mui/material";
import Image from "next/image";
import Link from "next/link";

const AboutSection: React.FC = () => {
  return (
    <Box
      component="section"
      sx={{
        py: { xs: 8, md: 12 },
        background: "linear-gradient(135deg, #0d0d0d, #1a1a1a)",
        color: "#fff",
      }}
    >
      <Container maxWidth="lg">
       
        <Box textAlign="center" mb={6}>
          <Typography variant="h3" fontWeight="bold" gutterBottom>
            About <span style={{ color: "#f5c518" }}>BodyGearHub</span>
          </Typography>
          <Typography
            variant="body1"
            sx={{ color: "rgba(255,255,255,0.75)", maxWidth: 700, mx: "auto" }}
          >
            BodyGearHub is your trusted hub for gym accessories, supplements,
            mobility gear, and equipment. We fuel your fitness journey with
            quality products you can trust.
          </Typography>
        </Box>

        
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: "center",
            gap: 6,
          }}
        >
        
          <Box
            sx={{
              flex: 1,
              borderRadius: "16px",
              overflow: "hidden",
              boxShadow: "0 10px 25px rgba(0,0,0,0.6)",
              maxHeight: 360,
            }}
          >
            <Image
              src="/aboutImg/img-1.jpg"
              alt="BodyGearHub Fitness"
              width={700}
              height={450}
              style={{ objectFit: "cover", width: "100%", height: "100%" }}
            />
          </Box>

          
          <Box sx={{ flex: 1 }}>
            <Typography
              variant="h4"
              fontWeight="bold"
              gutterBottom
              sx={{ color: "#f5c518" }}
            >
              Our Mission
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 2, lineHeight: 1.8 }}
            >
              At BodyGearHub, we’re on a mission to help athletes and everyday
              heroes train harder, recover smarter, and live healthier.
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 3, lineHeight: 1.8 }}
            >
              From lifting accessories and mobility tools to clean supplements
              and durable equipment, everything your body needs is here.
            </Typography>

            <Button
              component={Link}
              href="/about"
              variant="outlined"
              size="large"
              sx={{
                border: "2px solid #f5c518",
                color: "#f5c518",
                fontWeight: "bold",
                px: 4,
                py: 1.5,
                borderRadius: "8px",
                transition: "0.3s",
                "&:hover": {
                  background: "linear-gradient(90deg, #FFD700, #FFA500)",
                  color: "#000",
                  border: "2px solid transparent",
                },
              }}
            >
              Learn More
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default AboutSection;
