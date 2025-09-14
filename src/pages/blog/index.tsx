"use client";
import React, { useMemo, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import {
  Box,
  Container,
  Typography,
  Card,
  CardActionArea,
  CardContent,
  Chip,
  Stack,
  TextField,
  InputAdornment,
  Tabs,
  Tab,
  Button,
  Divider,
  Pagination,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import LocalFireDepartmentIcon from "@mui/icons-material/LocalFireDepartment";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";

export type BlogTag =
  | "Supplements"
  | "Accessories"
  | "Mobility"
  | "Equipment"
  | "Guides"
  | "Nutrition"
  | "Recovery";

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  coverImage: string;
  category: BlogTag;
  readTimeMins: number;
  publishedAt: string;
  featured?: boolean;
  tags: BlogTag[];
}

export const POSTS: BlogPost[] = [
  {
    id: "1",
    title: "Best Wrist Wraps & Belts: Build Stable Lifts in Weeks",
    slug: "best-wrist-wraps-and-belts",
    excerpt:
      "A buyer's guide to wrist wraps, lifting straps, and belts—what to choose for squats, pulls, and presses.",
    coverImage: "/blogImg/img-5.png",
    category: "Accessories",
    readTimeMins: 6,
    publishedAt: "2025-08-21",
    featured: true,
    tags: ["Accessories", "Guides"],
  },
  {
    id: "2",
    title: "Creatine 101: How to Dose, When to Take, What to Expect",
    slug: "creatine-101-dosing-timing",
    excerpt:
      "We unpack loading vs. daily dosing, hydration tips, and pairing creatine with carbs for best uptake.",
    coverImage: "/blogImg/img-6.png",
    category: "Supplements",
    readTimeMins: 7,
    publishedAt: "2025-07-14",
    tags: ["Supplements", "Nutrition"],
  },
  {
    id: "3",
    title: "Mobility Routine for Desk Workers: 10 Minutes to Unlock Hips",
    slug: "mobility-routine-desk-workers",
    excerpt:
      "Step-by-step hip and T-spine flow using bands, rollers, and massage balls—no warmup wasted.",
    coverImage: "/blogImg/img-7.png",
    category: "Mobility",
    readTimeMins: 5,
    publishedAt: "2025-06-11",
    tags: ["Mobility", "Recovery"],
  },
  {
    id: "4",
    title: "Home Gym Starter Kit Under ₹25,000: Smart Choices",
    slug: "home-gym-starter-kit-under-25k",
    excerpt:
      "Barbell, plates, adjustable bench, and resistance bands that maximize value without sacrificing safety.",
    coverImage: "/blogImg/img-8.png",
    category: "Equipment",
    readTimeMins: 8,
    publishedAt: "2025-05-02",
    tags: ["Equipment", "Guides"],
  },
  {
    id: "5",
    title: "Pre-Workout vs Coffee: Which Powers Your Session Better?",
    slug: "preworkout-vs-coffee",
    excerpt:
      "We compare caffeine, beta-alanine tingles, pumps, and cost-per-serving—plus when to skip stimulants.",
    coverImage: "/blogImg/img-9.png",
    category: "Supplements",
    readTimeMins: 6,
    publishedAt: "2025-04-18",
    tags: ["Supplements", "Nutrition"],
  },
  {
    id: "6",
    title: "Foam Roller Playbook: Recover Faster in 6 Moves",
    slug: "foam-roller-playbook",
    excerpt:
      "A simple rolling sequence for quads, glutes, lats, and calves to reduce soreness and improve range.",
    coverImage: "/blogImg/img-10.png",
    category: "Mobility",
    readTimeMins: 4,
    publishedAt: "2025-03-29",
    tags: ["Mobility", "Recovery"],
  },
];

const ALL_CATEGORIES: (BlogTag | "All")[] = [
  "All",
  "Accessories",
  "Supplements",
  "Mobility",
  "Equipment",
  "Guides",
  "Nutrition",
  "Recovery",
];

function formatDate(dateISO: string) {
  return new Date(dateISO).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "2-digit",
  });
}

export default function BlogPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<(typeof ALL_CATEGORIES)[number]>("All");
  const [page, setPage] = useState(1);
  const PAGE_SIZE = 6;

  const featuredPost = POSTS.find((p) => p.featured);

  const filtered = useMemo(() => {
    const s = search.toLowerCase();
    return POSTS.filter(
      (p) =>
        (category === "All" ||
          p.category === category ||
          p.tags.includes(category as BlogTag)) &&
        (p.title.toLowerCase().includes(s) ||
          p.excerpt.toLowerCase().includes(s))
    ).sort(
      (a, b) =>
        (b.featured ? 1 : 0) - (a.featured ? 1 : 0) ||
        b.publishedAt.localeCompare(a.publishedAt)
    );
  }, [search, category]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <>
      <Head>
        <title>Blog | BodyGearHub</title>
        <meta
          name="description"
          content="Insights on gym accessories, supplements, mobility gear, and equipment. Tutorials, buying guides, and recovery tips from BodyGearHub."
        />
      </Head>

      
      <Box
        sx={{
          background:
            "linear-gradient(135deg, rgba(10,10,10,.9), rgba(25,25,25,.92)), url('/blog/hero-texture.jpg')",
          backgroundSize: "cover",
          color: "#fff",
          py: { xs: 8, md: 12 },
        }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              gap: 4,
              alignItems: "center",
            }}
          >
           
            <Box flex={1}>
              <Stack spacing={2}>
                <Chip
                  
                  label="New from BodyGearHub"
                  sx={{
                    alignSelf: "flex-start",
                    color: "#111",
                    background: "#f5c518",
                    fontWeight: 700,
                  }}
                />
                <Typography variant="h3" fontWeight={800} lineHeight={1.1}>
                  Train Smarter: Gear, Fuel & Recovery Guides
                </Typography>
                <Typography variant="h6" color="rgba(255,255,255,.8)">
                  The official BodyGearHub blog—expert tips on accessories,
                  supplements, mobility and home-gym equipment.
                </Typography>
                <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                  <Link href="#articles" passHref>
                    <Button
                      variant="contained"
                      size="large"
                      color="warning"
                      endIcon={<ArrowOutwardIcon />}
                    >
                      Read Articles
                    </Button>
                  </Link>
                  <Link href="/shop" passHref>
                    <Button variant="outlined" size="large" color="inherit">
                      Shop Gear
                    </Button>
                  </Link>
                </Stack>
              </Stack>
            </Box>

           
            <Box flex={1}>
              {featuredPost && (
                <Card
                  sx={{ background: "#fff", borderRadius: 3, overflow: "hidden" }}
                >
                  <CardActionArea component={Link} href={`/blog/${featuredPost.slug}`}>
                    <Box sx={{ position: "relative", width: "100%", height: 260 }}>
                      <Image
                        src={featuredPost.coverImage}
                        alt={featuredPost.title}
                        fill
                        style={{ objectFit: "cover" }}
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    </Box>
                    <CardContent>
                      <Stack direction="row" spacing={1} alignItems="center" mb={1}>
                        <AutoAwesomeIcon fontSize="small" />
                        <Typography variant="overline">Featured</Typography>
                        <Divider
                          orientation="vertical"
                          flexItem
                          sx={{ mx: 1, opacity: 0.3 }}
                        />
                        <AccessTimeIcon fontSize="small" />
                        <Typography variant="caption">
                          {featuredPost.readTimeMins} min read
                        </Typography>
                      </Stack>
                      <Typography variant="h5" fontWeight={800} gutterBottom>
                        {featuredPost.title}
                      </Typography>
                      <Typography color="text.secondary">
                        {featuredPost.excerpt}
                      </Typography>
                    </CardContent>
                  </CardActionArea>
                </Card>
              )}
            </Box>
          </Box>
        </Container>
      </Box>

      
      <Box
        sx={{
          py: 3,
          bgcolor: "#0b0b0b",
          borderTop: "1px solid #1f1f1f",
          borderBottom: "1px solid #1f1f1f",
        }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              gap: 2,
              alignItems: "center",
            }}
          >
            <Box flex={1}>
              <TextField
                fullWidth
                placeholder="Search articles, e.g., creatine, wrist wraps, home gym..."
                value={search}
                onChange={(e) => {
                  setPage(1);
                  setSearch(e.target.value);
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  "& .MuiOutlinedInput-root": { bgcolor: "#121212" },
                  input: { color: "#fff" },
                }}
              />
            </Box>
            <Box flex={2}>
              <Tabs
                value={ALL_CATEGORIES.indexOf(category)}
                onChange={(_, i) => {
                  setCategory(ALL_CATEGORIES[i]);
                  setPage(1);
                }}
                variant="scrollable"
                scrollButtons
                allowScrollButtonsMobile
                textColor="inherit"
                indicatorColor="secondary"
              >
                {ALL_CATEGORIES.map((c) => (
                  <Tab key={c} label={c} sx={{ color: "#fff" }} />
                ))}
              </Tabs>
            </Box>
          </Box>
        </Container>
      </Box>

      
      <Box id="articles" sx={{ py: 6, bgcolor: "#0e0e0e" }}>
        <Container maxWidth="lg">
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "1fr 1fr 1fr" },
              gap: 3,
            }}
          >
            {paged.map((post) => (
              <Card
                key={post.id}
                sx={{
                  bgcolor: "#fff",
                  borderRadius: 3,
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <CardActionArea component={Link} href={`/blog/${post.slug}`}>
                  <Box sx={{ position: "relative", width: "100%", height: 190 }}>
                    <Image
                      src={post.coverImage}
                      alt={post.title}
                      fill
                      style={{ objectFit: "cover" }}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </Box>
                  <CardContent>
                    <Stack direction="row" spacing={1} mb={1}>
                      <Chip label={post.category} size="small" color="warning" />
                      <Stack direction="row" spacing={1} alignItems="center">
                        <AccessTimeIcon fontSize="small" />
                        <Typography variant="caption">
                          {post.readTimeMins} min
                        </Typography>
                      </Stack>
                      <Typography
                        variant="caption"
                        sx={{ ml: "auto", opacity: 0.7 }}
                      >
                        {formatDate(post.publishedAt)}
                      </Typography>
                    </Stack>
                    <Typography variant="h6" fontWeight={800} gutterBottom>
                      {post.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {post.excerpt}
                    </Typography>
                  </CardContent>
                </CardActionArea>
              </Card>
            ))}
          </Box>

          <Stack alignItems="center" mt={6}>
            <Pagination
              count={totalPages}
              page={page}
              onChange={(_, v) => setPage(v)}
              shape="rounded"
              color="standard"
              sx={{
                ".MuiPaginationItem-root": { color: "#fff" },
                ".Mui-selected": { bgcolor: "#1f1f1f !important" },
              }}
            />
          </Stack>
        </Container>
      </Box>

      
      <Box
        sx={{
          py: 8,
          bgcolor: "#121212",
          borderTop: "1px solid #1f1f1f",
        }}
      >
        <Container maxWidth="md">
          <Card
            sx={{
              p: { xs: 3, md: 5 },
              borderRadius: 4,
              bgcolor: "#b8b6b6ff",
            }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: { xs: "column", md: "row" },
                gap: 3,
                alignItems: "center",
              }}
            >
              <Box flex={2}>
                <Typography variant="h5" fontWeight={800} gutterBottom>
                  Get new articles & gear drops first
                </Typography>
                <Typography color="text.secondary" paragraph>
                  Join the BodyGearHub list for expert guides, exclusive offers,
                  and launch alerts.
                </Typography>
                <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                  <TextField
                    fullWidth
                    placeholder="Enter your email"
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        bgcolor: "#121212",
                        color: "#fff",
                      },
                    }}
                  />
                  <Button variant="contained" color="warning" size="large">
                    Subscribe
                  </Button>
                </Stack>
              </Box>
              <Box flex={1} sx={{ position: "relative", width: "100%", height: 160 }}>
                {/* Optional image */}
              </Box>
            </Box>
          </Card>
        </Container>
      </Box>
    </>
  );
}







