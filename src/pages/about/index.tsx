import React from "react"; 
import Head from "next/head";
import {
    Box,
    Container,
    Typography,
    Button,
    Card,
    CardContent,
} from "@mui/material";
import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";
import FavoriteIcon from "@mui/icons-material/Favorite";
import VerifiedIcon from "@mui/icons-material/Verified";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import Image from "next/image";

const AboutPage: React.FC = () => {
    return (
        <>
            <Head>
                <title>About Us | BodyGearHub</title>
                <meta
                    name="description"
                    content="BodyGearHub – your trusted hub for premium gym accessories, supplements, mobility gear, and fitness equipment."
                />
            </Head>

            <Box
                sx={{
                    minHeight: "100vh",
                    py: 8,
                    background: `
      linear-gradient(135deg, rgba(13,13,13,0.95), rgba(26,26,26,0.9) 60%, rgba(38,38,38,0.85)),
      url('')
    `,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat",
                    color: "#f5c518",
                }}
            >
                <Container maxWidth="lg">
                    
                    <Box textAlign="center" mb={8}>
                        <Typography
                            variant="h3"
                            fontWeight="bold"
                            gutterBottom
                            sx={{ color: "#f5c518" }}
                        >
                            About <span style={{ color: "#fff" }}>BodyGearHub</span>
                        </Typography>
                        <Typography
                            variant="h6"
                            sx={{
                                color: "rgba(255,255,255,0.7)",
                                maxWidth: "700px",
                                mx: "auto",
                            }}
                        >
                            BodyGearHub is more than just a fitness store — it’s your all-in-one
                            hub for gym accessories, supplements, mobility gear, and equipment.
                            We’re here to fuel your fitness journey with quality products you
                            can trust.
                        </Typography>
                    </Box>

                    {/* Mission Section */}
                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: { xs: "column", md: "row" },
                            alignItems: "center",
                            gap: 6,
                            mb: 14,
                        }}
                    >
                        <Box
                            sx={{
                                flex: 1,
                                borderRadius: "16px",
                                overflow: "hidden",
                                boxShadow: "0 12px 30px rgba(0,0,0,0.6)",
                                transition: "0.4s",
                                "&:hover": { transform: "scale(1.05)" },
                                width: "100%",
                                maxHeight: 400,
                            }}
                        >
                            <Image
                                src="/aboutImg/img-1.jpg"
                                alt="BodyGearHub Fitness Products"
                                width={800}
                                height={500}
                                style={{
                                    objectFit: "cover",
                                    width: "100%",
                                    height: "100%",
                                }}
                            />
                        </Box>

                        <Box
                            sx={{
                                flex: 1,
                                display: "flex",
                                flexDirection: "column",
                                justifyContent: "center",
                            }}
                        >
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
                                sx={{
                                    color: "rgba(255,255,255,0.9)",
                                    mb: 2,
                                    lineHeight: 1.8,
                                }}
                            >
                                At BodyGearHub, our mission is simple: to provide fitness
                                enthusiasts, athletes, and everyday heroes with the best gear
                                and supplements to train harder, recover smarter, and live
                                healthier.
                            </Typography>
                            <Typography
                                variant="body1"
                                sx={{ color: "rgba(255,255,255,0.9)", lineHeight: 1.8 }}
                            >
                                From lifting accessories and mobility tools to clean supplements
                                and durable equipment, we deliver everything your body needs in
                                one trusted place.
                            </Typography>
                        </Box>
                    </Box>

                    {/* Why Choose Us */}
                    <Box textAlign="center" mb={12}>
                        <Typography
                            variant="h4"
                            fontWeight="bold"
                            gutterBottom
                            sx={{ color: "#f5c518" }}
                        >
                            Why Choose BodyGearHub?
                        </Typography>
                        <Typography
                            variant="body1"
                            sx={{ color: "rgba(255,255,255,0.7)", mb: 5 }}
                        >
                            Because your fitness journey deserves the best — gear and
                            supplements that are{" "}
                            <strong>premium, effective, and trusted worldwide</strong>.
                        </Typography>

                        <Box
                            sx={{
                                display: "flex",
                                flexWrap: "wrap",
                                justifyContent: "center",
                                gap: 3,
                            }}
                        >
                            {[
                                {
                                    icon: <VerifiedIcon sx={{ fontSize: 50 }} />,
                                    title: "Premium Quality",
                                    text: "Every product is tested and trusted to deliver lasting performance.",
                                },
                                {
                                    icon: <FitnessCenterIcon sx={{ fontSize: 50 }} />,
                                    title: "Complete Fitness Hub",
                                    text: "From gear to supplements, everything your body needs in one place.",
                                },
                                {
                                    icon: <LocalShippingIcon sx={{ fontSize: 50 }} />,
                                    title: "Fast Delivery",
                                    text: "Get your fitness essentials quickly with secure nationwide shipping.",
                                },
                                {
                                    icon: <FavoriteIcon sx={{ fontSize: 50 }} />,
                                    title: "Trusted by Athletes",
                                    text: "Backed by fitness enthusiasts, athletes, and professionals across the globe.",
                                },
                            ].map((item, i) => (
                                <Card
                                    key={i}
                                    sx={{
                                        flex: "1 1 250px",
                                        maxWidth: 300,
                                        p: 3,
                                        textAlign: "center",
                                        borderRadius: 3,
                                        background: "linear-gradient(145deg, #1a1a1a, #0d0d0d)",
                                        color: "#f5c518",
                                        boxShadow: "0 6px 15px rgba(0,0,0,0.6)",
                                        display: "flex",
                                        flexDirection: "column",
                                        justifyContent: "center",
                                        transition: "0.3s",
                                        "&:hover": {
                                            transform: "translateY(-6px)",
                                            boxShadow: "0 8px 20px rgba(0,0,0,0.8)",
                                        },
                                    }}
                                >
                                    <CardContent>
                                        <Box sx={{ mb: 2 }}>{item.icon}</Box>
                                        <Typography variant="h6" fontWeight="bold" sx={{ mb: 1 }}>
                                            {item.title}
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            sx={{ color: "rgba(255,255,255,0.7)" }}
                                        >
                                            {item.text}
                                        </Typography>
                                    </CardContent>
                                </Card>
                            ))}
                        </Box>
                    </Box>

                    {/* CTA */}
                    <Box textAlign="center">
                        <Typography
                            variant="h4"
                            fontWeight="bold"
                            gutterBottom
                            sx={{ color: "#f5c518" }}
                        >
                            Fuel Your Fitness Journey Today
                        </Typography>
                        <Typography
                            variant="body1"
                            sx={{ color: "rgba(255,255,255,0.7)", mb: 3 }}
                        >
                            Explore BodyGearHub’s collection and take the first step toward
                            building strength, improving mobility, and achieving your fitness
                            goals with trusted products.
                        </Typography>

                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "center",
                                gap: 2,
                                mt: 2,
                                flexWrap: "wrap",
                            }}
                        >

                            <Button
                                variant="outlined"
                                size="large"
                                sx={{
                                    border: "2px solid #f5c518",          
                                    color: "#f5c518",                    
                                    px: 4,
                                    py: 1.5,
                                    fontWeight: "bold",
                                    borderRadius: "8px",
                                    background: "transparent",            
                                    transition: "all 0.3s ease",
                                    "&:hover": {
                                        background: "linear-gradient(90deg, #FFD700, #FFA500)", 
                                        color: "#000",                    
                                        border: "2px solid transparent",  
                                    },
                                }}
                                onClick={() => alert("Redirect to Shop Page")}
                            >
                                Shop Now
                            </Button>

                            <Button
                                variant="outlined"
                                size="large"
                                sx={{
                                    border: "2px solid transparent",    
                                    color: "#f5c518",                   
                                    px: 4,
                                    py: 1.5,
                                    fontWeight: "bold",
                                    borderRadius: "8px",
                                    background: "#1a1a1a",              
                                    transition: "all 0.3s ease",
                                    "&:hover": {
                                        background: "linear-gradient(90deg, #FFD700, #FFA500)", 
                                        color: "#000",                   
                                        border: "2px solid transparent",  
                                    },
                                }}
                                onClick={() => alert("Redirect to Contact Page")}
                            >
                                Contact Us
                            </Button>

                        </Box>
                    </Box>
                </Container>
            </Box>
        </>
    );
};

export default AboutPage;
