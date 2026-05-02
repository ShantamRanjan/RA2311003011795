"use client";

import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import Box from "@mui/material/Box";
import EventIcon from "@mui/icons-material/Event";
import SchoolIcon from "@mui/icons-material/School";
import WorkIcon from "@mui/icons-material/Work";
import type { Notification, NotificationType } from "@/types";
import type { ReactElement } from "react";

const TYPE_CONFIG: Record<NotificationType, { color: "primary" | "warning" | "success"; icon: ReactElement }> = {
  Event: { color: "primary", icon: <EventIcon fontSize="small" /> },
  Result: { color: "warning", icon: <SchoolIcon fontSize="small" /> },
  Placement: { color: "success", icon: <WorkIcon fontSize="small" /> },
};

interface Props {
  notification: Notification;
  rank?: number;
}

export default function NotificationCard({ notification, rank }: Props) {
  const { color, icon } = TYPE_CONFIG[notification.Type];

  const formattedTime = new Date(notification.Timestamp).toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });

  return (
    <Card variant="outlined" sx={{ mb: 1.5, borderRadius: 2, transition: "box-shadow 0.2s", "&:hover": { boxShadow: 4 } }}>
      <CardContent sx={{ pb: "12px !important" }}>
        <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1.5 }}>
          {rank !== undefined && (
            <Box
              sx={{
                minWidth: 32,
                height: 32,
                borderRadius: "50%",
                bgcolor: "primary.main",
                color: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 13,
                fontWeight: 700,
                flexShrink: 0,
                mt: 0.25,
              }}
            >
              {rank}
            </Box>
          )}
          <Box sx={{ flex: 1 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.75 }}>
              <Chip
                icon={icon}
                label={notification.Type}
                color={color}
                size="small"
                variant="filled"
              />
              <Typography variant="caption" color="text.secondary">
                {formattedTime}
              </Typography>
            </Box>
            <Typography variant="body1" fontWeight={500}>
              {notification.Message}
            </Typography>
            <Typography variant="caption" color="text.disabled" sx={{ mt: 0.5, display: "block" }}>
              ID: {notification.ID}
            </Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}
