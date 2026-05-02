"use client";

import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import NotificationsIcon from "@mui/icons-material/Notifications";
import StarIcon from "@mui/icons-material/Star";
import Box from "@mui/material/Box";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <AppBar position="sticky" elevation={2}>
      <Toolbar>
        <NotificationsIcon sx={{ mr: 1.5 }} />
        <Typography variant="h6" component="div" sx={{ flexGrow: 0, mr: 4 }}>
          Campus Notifications
        </Typography>
        <Box sx={{ display: "flex", gap: 1 }}>
          <Button
            component={Link}
            href="/"
            color="inherit"
            startIcon={<NotificationsIcon />}
            variant={pathname === "/" ? "outlined" : "text"}
            sx={{ borderColor: "rgba(255,255,255,0.6)" }}
          >
            All Notifications
          </Button>
          <Button
            component={Link}
            href="/priority"
            color="inherit"
            startIcon={<StarIcon />}
            variant={pathname === "/priority" ? "outlined" : "text"}
            sx={{ borderColor: "rgba(255,255,255,0.6)" }}
          >
            Priority Inbox
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
