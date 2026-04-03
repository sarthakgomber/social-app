import React, { useState, useRef } from "react";
import {
  Card, CardContent, TextField, Button, Box, Avatar,
  IconButton, Typography, CircularProgress, Chip,
} from "@mui/material";
import { Image, Close } from "@mui/icons-material";
import { createPost } from "../api";
import { useAuth } from "../context/AuthContext";

export default function CreatePost({ onPostCreated }) {
  const { user } = useAuth();
  const [text, setText] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const fileInputRef = useRef();

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setError("Image must be under 5MB");
      return;
    }
    setImage(file);
    setPreview(URL.createObjectURL(file));
    setError("");
  };

  const removeImage = () => {
    setImage(null);
    setPreview("");
    fileInputRef.current.value = "";
  };

  const handleSubmit = async () => {
    if (!text.trim() && !image) {
      setError("Add some text or an image to post");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const formData = new FormData();
      if (text.trim()) formData.append("text", text.trim());
      if (image) formData.append("image", image);

      const res = await createPost(formData);
      onPostCreated(res.data);
      setText("");
      setImage(null);
      setPreview("");
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create post");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card sx={{ mb: 2.5 }}>
      <CardContent sx={{ pb: "16px !important" }}>
        <Box sx={{ display: "flex", gap: 1.5, alignItems: "flex-start" }}>
          <Avatar sx={{ bgcolor: "#e94560", fontWeight: 700, width: 40, height: 40 }}>
            {user?.username[0].toUpperCase()}
          </Avatar>

          <Box sx={{ flex: 1 }}>
            <TextField
              fullWidth
              multiline
              minRows={2}
              maxRows={6}
              placeholder="What's on your mind?"
              value={text}
              onChange={(e) => setText(e.target.value)}
              variant="outlined"
              inputProps={{ maxLength: 500 }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 3,
                  backgroundColor: "#f8f9fa",
                  "& fieldset": { border: "none" },
                  "&:hover fieldset": { border: "1px solid #ddd" },
                  "&.Mui-focused fieldset": { border: "1px solid #e94560" },
                },
              }}
            />

            {preview && (
              <Box sx={{ position: "relative", mt: 1.5, display: "inline-block" }}>
                <img
                  src={preview}
                  alt="preview"
                  style={{
                    maxWidth: "100%",
                    maxHeight: 260,
                    borderRadius: 10,
                    display: "block",
                    objectFit: "cover",
                  }}
                />
                <IconButton
                  size="small"
                  onClick={removeImage}
                  sx={{
                    position: "absolute", top: 6, right: 6,
                    bgcolor: "rgba(0,0,0,0.55)", color: "#fff",
                    "&:hover": { bgcolor: "rgba(0,0,0,0.75)" },
                  }}
                >
                  <Close fontSize="small" />
                </IconButton>
              </Box>
            )}

            {error && (
              <Typography variant="caption" color="error" sx={{ mt: 0.5, display: "block" }}>
                {error}
              </Typography>
            )}

            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mt: 1.5 }}>
              <Box sx={{ display: "flex", gap: 1 }}>
                <input
                  type="file"
                  accept="image/*"
                  ref={fileInputRef}
                  style={{ display: "none" }}
                  onChange={handleImageChange}
                />
                <IconButton
                  size="small"
                  onClick={() => fileInputRef.current.click()}
                  sx={{ color: "#888", "&:hover": { color: "#e94560" } }}
                >
                  <Image />
                </IconButton>
                {text.length > 400 && (
                  <Chip
                    label={`${500 - text.length}`}
                    size="small"
                    color={text.length > 480 ? "error" : "default"}
                    variant="outlined"
                    sx={{ fontSize: "0.7rem", height: 24 }}
                  />
                )}
              </Box>

              <Button
                variant="contained"
                size="small"
                onClick={handleSubmit}
                disabled={loading || (!text.trim() && !image)}
                sx={{
                  px: 3, py: 0.75, borderRadius: 6,
                  background: "#e94560",
                  "&:hover": { background: "#c73652" },
                  "&:disabled": { background: "#ddd" },
                }}
              >
                {loading ? <CircularProgress size={18} sx={{ color: "#fff" }} /> : "Post"}
              </Button>
            </Box>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}
