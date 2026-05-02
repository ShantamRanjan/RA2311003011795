"use client";

import { useState, useEffect, useCallback } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Pagination from "@mui/material/Pagination";
import CircularProgress from "@mui/material/CircularProgress";
import Alert from "@mui/material/Alert";
import Divider from "@mui/material/Divider";
import Paper from "@mui/material/Paper";
import FilterBar from "./FilterBar";
import NotificationCard from "./NotificationCard";
import type { Notification, NotificationType } from "@/types";

const PAGE_SIZE = 10;

export default function AllNotificationsClient() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [typeFilter, setTypeFilter] = useState<NotificationType | "">("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams({ limit: String(PAGE_SIZE), page: String(page) });
      if (typeFilter) params.set("notification_type", typeFilter);
      const res = await fetch(`/api/notifications?${params}`);
      if (!res.ok) throw new Error(`Failed to load notifications (${res.status})`);
      const data: { notifications: Notification[]; pages: number } = await res.json();
      setNotifications(data.notifications);
      setTotalPages(data.pages);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }, [typeFilter, page]);

  useEffect(() => {
    setPage(1);
  }, [typeFilter]);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <Box>
      <Paper variant="outlined" sx={{ p: 2, mb: 3, borderRadius: 2 }}>
        <FilterBar value={typeFilter} onChange={setTypeFilter} />
      </Paper>

      {loading && (
        <Box sx={{ display: "flex", justifyContent: "center", py: 6 }}>
          <CircularProgress />
        </Box>
      )}

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      {!loading && !error && notifications.length === 0 && (
        <Alert severity="info">No notifications found for the selected filter.</Alert>
      )}

      {!loading && notifications.map((n) => (
        <NotificationCard key={n.ID} notification={n} />
      ))}

      {!loading && totalPages > 1 && (
        <>
          <Divider sx={{ my: 3 }} />
          <Box sx={{ display: "flex", justifyContent: "center" }}>
            <Pagination
              count={totalPages}
              page={page}
              onChange={(_, p) => setPage(p)}
              color="primary"
              shape="rounded"
            />
          </Box>
        </>
      )}
    </Box>
  );
}
