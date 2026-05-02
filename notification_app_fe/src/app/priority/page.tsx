import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import StarIcon from "@mui/icons-material/Star";
import PriorityInboxClient from "@/components/PriorityInboxClient";
import { Log } from "@/middleware/logger";

export const dynamic = "force-dynamic";

export default async function PriorityInboxPage() {
  await Log("frontend", "info", "page", "Priority Inbox page rendered");

  return (
    <Container maxWidth="md" sx={{ py: 3 }}>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 3 }}>
        <StarIcon sx={{ fontSize: 32, color: "secondary.main" }} />
        <Typography variant="h5" component="h1">
          Priority Inbox
        </Typography>
      </Box>
      <PriorityInboxClient />
    </Container>
  );
}
