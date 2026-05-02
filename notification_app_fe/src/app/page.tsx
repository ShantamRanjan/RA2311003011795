import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import NotificationsIcon from "@mui/icons-material/Notifications";
import AllNotificationsClient from "@/components/AllNotificationsClient";
import { Log } from "@/middleware/logger";

export const dynamic = "force-dynamic";

export default async function AllNotificationsPage() {
  await Log("frontend", "info", "page", "All Notifications page rendered");

  return (
    <Container maxWidth="md" sx={{ py: 3 }}>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 3 }}>
        <NotificationsIcon color="primary" sx={{ fontSize: 32 }} />
        <Typography variant="h5" component="h1">
          All Notifications
        </Typography>
      </Box>
      <AllNotificationsClient />
    </Container>
  );
}
