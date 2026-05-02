"use client";

import { useState, useEffect, useCallback } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import CircularProgress from "@mui/material/CircularProgress";
import Alert from "@mui/material/Alert";
import Paper from "@mui/material/Paper";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import FilterBar from "./FilterBar";
import PriorityControls from "./PriorityControls";
import NotificationCard from "./NotificationCard";
import type { Notification, NotificationType, TopN } from "@/types";
import { PRIORITY_WEIGHT } from "@/types";

export default function PriorityInboxClient() {
  const [all, setAll] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [typeFilter, setTypeFilter] = useState<NotificationType | "">("");
  const [topN, setTopN] = useState<TopN>(10);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams({ limit: "100" });
      if (typeFilter) params.set("notification_type", typeFilter);
      const res = await fetch(`/api/notifications?${params}`);
      if (!res.ok) throw new Error(`Failed to load (${res.status})`);
      const data: { notifications: Notification[] } = await res.json();
      setAll(data.notifications);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }, [typeFilter]);

  useEffect(() => { load(); }, [load]);

  const prioritized = [...all]
    .sort((a, b) => {
      const weightDiff = PRIORITY_WEIGHT[b.Type] - PRIORITY_WEIGHT[a.Type];
      if (weightDiff !== 0) return weightDiff;
      return new Date(b.Timestamp).getTime() - new Date(a.Timestamp).getTime();
    })
    .slice(0, topN);

  return (
    <Box>
      <Paper variant="outlined" sx={{ p: 2, mb: 3, borderRadius: 2 }}>
        <Stack spacing={2}>
          <PriorityControls topN={topN} onChange={setTopN} />
          <Divider />
          <FilterBar value={typeFilter} onChange={setTypeFilter} />
        </Stack>
      </Paper>

      <Box sx={{ mb: 2, display: "flex", alignItems: "center", gap: 1 }}>
        <Typography variant="body2" color="text.secondary">
          Priority order: <strong>Placement</strong> › <strong>Result</strong> › <strong>Event</strong>
        </Typography>
      </Box>

      {loading && (
        <Box sx={{ display: "flex", justifyContent: "center", py: 6 }}>
          <CircularProgress />
        </Box>
      )}

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      {!loading && !error && prioritized.length === 0 && (
        <Alert severity="info">No priority notifications found.</Alert>
      )}

      {!loading && prioritized.map((n, i) => (
        <NotificationCard key={n.ID} notification={n} rank={i + 1} />
      ))}
    </Box>
  );
}
