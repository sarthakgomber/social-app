import React from "react";
import {
  AppBar, Toolbar, Typography, Button, Avatar, Box, IconButton, Tooltip,
} from "@mui/material";
import { Logout } from "@mui/icons-material";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logoutUser } = useAuth();

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        background: "#1a1a2e",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between", maxWidth: 680, width: "100%", mx: "auto", px: 2 }}>
        <Typography
          variant="h6"
          fontWeight={800}
          sx={{ letterSpacing: "-0.5px", color: "#fff" }}
        >
          Social<span style={{ color: "#e94560" }}>App</span>
        </Typography>

        {user && (
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <Avatar
              sx={{ width: 34, height: 34, bgcolor: "#e94560", fontSize: "0.85rem", fontWeight: 700 }}
            >
              {user.username[0].toUpperCase()}
            </Avatar>
            <Typography variant="body2" sx={{ color: "#fff", fontWeight: 500 }}>
              {user.username}
            </Typography>
            <Tooltip title="Logout">
              <IconButton onClick={logoutUser} size="small" sx={{ color: "rgba(255,255,255,0.6)" }}>
                <Logout fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
}
