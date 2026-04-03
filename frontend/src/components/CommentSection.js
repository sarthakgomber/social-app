import React, { useState } from "react";
import {
  Box, TextField, Button, Avatar, Typography, Divider,
  CircularProgress,
} from "@mui/material";
import { commentPost } from "../api";
import { useAuth } from "../context/AuthContext";

function timeAgo(dateString) {
  const diff = (Date.now() - new Date(dateString)) / 1000;
  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

export default function CommentSection({ postId, comments, onCommentAdded }) {
  const { user } = useAuth();
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setLoading(true);
    try {
      const res = await commentPost(postId, text.trim());
      onCommentAdded(res.data);
      setText("");
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box>
      {comments.length > 0 && (
        <Box sx={{ mb: 2 }}>
          {comments.map((c) => (
            <Box key={c._id} sx={{ display: "flex", gap: 1.5, mb: 1.5 }}>
              <Avatar sx={{ width: 30, height: 30, bgcolor: "#0f3460", fontSize: "0.75rem", fontWeight: 700, flexShrink: 0 }}>
                {c.username[0].toUpperCase()}
              </Avatar>
              <Box
                sx={{
                  bgcolor: "#f8f9fa",
                  borderRadius: 3,
                  px: 1.5,
                  py: 0.75,
                  flex: 1,
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.25 }}>
                  <Typography variant="caption" fontWeight={700} color="primary">
                    {c.username}
                  </Typography>
                  <Typography variant="caption" color="text.disabled">
                    {timeAgo(c.createdAt)}
                  </Typography>
                </Box>
                <Typography variant="body2" sx={{ lineHeight: 1.4 }}>
                  {c.text}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      )}

      <Box component="form" onSubmit={handleSubmit} sx={{ display: "flex", gap: 1, alignItems: "center" }}>
        <Avatar sx={{ width: 30, height: 30, bgcolor: "#e94560", fontSize: "0.75rem", fontWeight: 700, flexShrink: 0 }}>
          {user?.username[0].toUpperCase()}
        </Avatar>
        <TextField
          fullWidth
          size="small"
          placeholder="Write a comment..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          inputProps={{ maxLength: 300 }}
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: 6,
              backgroundColor: "#f8f9fa",
              "& fieldset": { border: "none" },
              "&.Mui-focused fieldset": { border: "1px solid #e94560" },
            },
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSubmit(e);
            }
          }}
        />
        <Button
          type="submit"
          variant="contained"
          size="small"
          disabled={!text.trim() || loading}
          sx={{
            borderRadius: 6, px: 2, flexShrink: 0,
            background: "#e94560",
            "&:hover": { background: "#c73652" },
            "&:disabled": { background: "#ddd" },
          }}
        >
          {loading ? <CircularProgress size={16} sx={{ color: "#fff" }} /> : "Reply"}
        </Button>
      </Box>
    </Box>
  );
}
