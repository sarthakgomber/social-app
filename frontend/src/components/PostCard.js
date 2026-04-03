import React, { useState } from "react";
import {
  Card, CardContent, Box, Avatar, Typography, IconButton,
  Divider, Collapse, Tooltip, Menu, MenuItem,
} from "@mui/material";
import {
  Favorite, FavoriteBorder, ChatBubbleOutline,
  MoreVert, Delete,
} from "@mui/icons-material";
import { likePost, deletePost } from "../api";
import { useAuth } from "../context/AuthContext";
import CommentSection from "./CommentSection";

function timeAgo(dateString) {
  const diff = (Date.now() - new Date(dateString)) / 1000;
  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  if (diff < 604800) return `${Math.floor(diff / 86400)}d ago`;
  return new Date(dateString).toLocaleDateString();
}

export default function PostCard({ post, onDelete }) {
  const { user } = useAuth();
  const [likes, setLikes] = useState(post.likes || []);
  const [comments, setComments] = useState(post.comments || []);
  const [showComments, setShowComments] = useState(false);
  const [likeLoading, setLikeLoading] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [imgExpanded, setImgExpanded] = useState(false);

  const isLiked = likes.includes(user?.username);
  const isOwner = post.user === user?._id || post.username === user?.username;

  const handleLike = async () => {
    if (likeLoading) return;
    setLikeLoading(true);
    try {
      const res = await likePost(post._id);
      setLikes(res.data.likes);
    } catch (err) {
      console.error(err);
    } finally {
      setLikeLoading(false);
    }
  };

  const handleDelete = async () => {
    setAnchorEl(null);
    try {
      await deletePost(post._id);
      onDelete(post._id);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCommentAdded = (newComment) => {
    setComments((prev) => [...prev, newComment]);
  };

  return (
    <Card sx={{ mb: 2 }}>
      <CardContent sx={{ pb: "16px !important" }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 1.5 }}>
          <Box sx={{ display: "flex", gap: 1.5, alignItems: "center" }}>
            <Avatar sx={{ bgcolor: "#0f3460", fontWeight: 700, width: 42, height: 42 }}>
              {post.username[0].toUpperCase()}
            </Avatar>
            <Box>
              <Typography variant="subtitle2" fontWeight={700} lineHeight={1.2}>
                {post.username}
              </Typography>
              <Typography variant="caption" color="text.disabled">
                {timeAgo(post.createdAt)}
              </Typography>
            </Box>
          </Box>

          {isOwner && (
            <>
              <IconButton size="small" onClick={(e) => setAnchorEl(e.currentTarget)}>
                <MoreVert fontSize="small" />
              </IconButton>
              <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)}>
                <MenuItem onClick={handleDelete} sx={{ color: "error.main", gap: 1 }}>
                  <Delete fontSize="small" /> Delete
                </MenuItem>
              </Menu>
            </>
          )}
        </Box>

        {post.text && (
          <Typography variant="body1" sx={{ mb: post.image ? 1.5 : 0, lineHeight: 1.6, whiteSpace: "pre-wrap" }}>
            {post.text}
          </Typography>
        )}

        {post.image && (
          <Box
            sx={{
              borderRadius: 3,
              overflow: "hidden",
              cursor: "pointer",
              mb: 1,
              maxHeight: imgExpanded ? "none" : 380,
            }}
            onClick={() => setImgExpanded(!imgExpanded)}
          >
            <img
              src={post.image}
              alt="post"
              style={{
                width: "100%",
                display: "block",
                objectFit: "cover",
                maxHeight: imgExpanded ? "none" : 380,
              }}
            />
          </Box>
        )}

        <Divider sx={{ my: 1.5 }} />

        <Box sx={{ display: "flex", gap: 0.5, alignItems: "center" }}>
          <Tooltip title={isLiked ? "Unlike" : "Like"}>
            <IconButton
              size="small"
              onClick={handleLike}
              disabled={likeLoading}
              sx={{ color: isLiked ? "#e94560" : "text.secondary" }}
            >
              {isLiked ? <Favorite fontSize="small" /> : <FavoriteBorder fontSize="small" />}
            </IconButton>
          </Tooltip>
          <Typography
            variant="caption"
            fontWeight={600}
            color={isLiked ? "#e94560" : "text.secondary"}
            sx={{ minWidth: 20, mr: 1.5 }}
          >
            {likes.length > 0 ? likes.length : ""}
          </Typography>

          <IconButton
            size="small"
            onClick={() => setShowComments(!showComments)}
            sx={{ color: showComments ? "#1a1a2e" : "text.secondary" }}
          >
            <ChatBubbleOutline fontSize="small" />
          </IconButton>
          <Typography variant="caption" fontWeight={600} color="text.secondary">
            {comments.length > 0 ? comments.length : ""}
          </Typography>
        </Box>

        {likes.length > 0 && (
          <Typography variant="caption" color="text.disabled" sx={{ display: "block", mt: 0.5, ml: 0.5 }}>
            {likes.slice(0, 3).join(", ")}
            {likes.length > 3 && ` and ${likes.length - 3} others`} liked this
          </Typography>
        )}

        <Collapse in={showComments}>
          <Divider sx={{ my: 1.5 }} />
          <CommentSection
            postId={post._id}
            comments={comments}
            onCommentAdded={handleCommentAdded}
          />
        </Collapse>
      </CardContent>
    </Card>
  );
}
