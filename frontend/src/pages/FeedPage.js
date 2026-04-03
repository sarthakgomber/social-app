import React, { useState, useEffect, useCallback } from "react";
import {
  Box, CircularProgress, Typography, Button, Container,
} from "@mui/material";
import { getPosts } from "../api";
import Navbar from "../components/Navbar";
import CreatePost from "../components/CreatePost";
import PostCard from "../components/PostCard";

export default function FeedPage() {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState("");

  const fetchPosts = useCallback(async (pageNum = 1, append = false) => {
    try {
      const res = await getPosts(pageNum);
      const { posts: newPosts, pages } = res.data;
      setPosts((prev) => append ? [...prev, ...newPosts] : newPosts);
      setTotalPages(pages);
    } catch {
      setError("Failed to load posts");
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, []);

  useEffect(() => {
    fetchPosts(1);
  }, [fetchPosts]);

  const handlePostCreated = (newPost) => {
    setPosts((prev) => [newPost, ...prev]);
  };

  const handlePostDeleted = (postId) => {
    setPosts((prev) => prev.filter((p) => p._id !== postId));
  };

  const loadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    setLoadingMore(true);
    fetchPosts(nextPage, true);
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default" }}>
      <Navbar />

      <Container maxWidth="sm" sx={{ py: 3 }}>
        <CreatePost onPostCreated={handlePostCreated} />

        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center", mt: 6 }}>
            <CircularProgress sx={{ color: "#e94560" }} />
          </Box>
        ) : error ? (
          <Box sx={{ textAlign: "center", mt: 6 }}>
            <Typography color="text.secondary">{error}</Typography>
            <Button onClick={() => fetchPosts(1)} sx={{ mt: 1, color: "#e94560" }}>
              Try again
            </Button>
          </Box>
        ) : posts.length === 0 ? (
          <Box sx={{ textAlign: "center", mt: 8 }}>
            <Typography variant="h6" color="text.secondary" fontWeight={600}>
              No posts yet
            </Typography>
            <Typography variant="body2" color="text.disabled" mt={0.5}>
              Be the first to share something!
            </Typography>
          </Box>
        ) : (
          <>
            {posts.map((post) => (
              <PostCard key={post._id} post={post} onDelete={handlePostDeleted} />
            ))}

            {page < totalPages && (
              <Box sx={{ textAlign: "center", mt: 2, mb: 4 }}>
                <Button
                  variant="outlined"
                  onClick={loadMore}
                  disabled={loadingMore}
                  sx={{
                    borderColor: "#e94560",
                    color: "#e94560",
                    borderRadius: 6,
                    px: 4,
                    "&:hover": { borderColor: "#c73652", bgcolor: "rgba(233,69,96,0.05)" },
                  }}
                >
                  {loadingMore ? (
                    <CircularProgress size={20} sx={{ color: "#e94560" }} />
                  ) : (
                    "Load more"
                  )}
                </Button>
              </Box>
            )}

            {page >= totalPages && posts.length > 0 && (
              <Typography variant="caption" color="text.disabled" textAlign="center" display="block" mb={4}>
                You've seen all posts
              </Typography>
            )}
          </>
        )}
      </Container>
    </Box>
  );
}
