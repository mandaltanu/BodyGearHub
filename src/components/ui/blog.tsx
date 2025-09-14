"use client";
import React, { FC } from "react";
import Link from "next/link";
import Image from "next/image";
import {
    Box,
    Container,
    Typography,
    Card,
    CardActionArea,
    CardContent,
    Stack,
    Chip,
    Button,
} from "@mui/material";
import AccessTimeIcon from "@mui/icons-material/AccessTime";

import type { BlogPost } from "@/pages/blog";
import { POSTS } from "@/pages/blog";

function formatDate(dateISO: string): string {
    return new Date(dateISO).toLocaleDateString("en-IN", {
        year: "numeric",
        month: "short",
        day: "2-digit",
    });
}

const BlogSection: FC = () => {

    const latest: BlogPost[] = [...POSTS]
        .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
        .slice(0, 3);

    return (
        <Box sx={{ py: 8, bgcolor: "#0e0e0e" }}>
            <Container maxWidth="lg">
                <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    mb={4}
                >
                    <Typography variant="h4" fontWeight={800} color="#fff">
                        Latest from the Blog
                    </Typography>
                    <Link href="/blog" passHref>
                        <Button variant="outlined" color="warning">
                            View All
                        </Button>
                    </Link>
                </Stack>

                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "1fr 1fr 1fr" },
                        gap: 3,
                    }}
                >
                    {latest.map((post) => (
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
                                    <Stack direction="row" spacing={1} mb={1} alignItems="center">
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
            </Container>
        </Box>
    );
};

export default BlogSection;
