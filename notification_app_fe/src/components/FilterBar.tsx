"use client";

import Box from "@mui/material/Box";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Typography from "@mui/material/Typography";
import EventIcon from "@mui/icons-material/Event";
import SchoolIcon from "@mui/icons-material/School";
import WorkIcon from "@mui/icons-material/Work";
import AllInboxIcon from "@mui/icons-material/AllInbox";
import type { NotificationType } from "@/types";

interface Props {
  value: NotificationType | "";
  onChange: (type: NotificationType | "") => void;
}

export default function FilterBar({ value, onChange }: Props) {
  const handleChange = (_: React.MouseEvent<HTMLElement>, newType: NotificationType | "" | null) => {
    onChange(newType ?? "");
  };

  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 2, flexWrap: "wrap" }}>
      <Typography variant="body2" color="text.secondary" fontWeight={500}>
        Filter by type:
      </Typography>
      <ToggleButtonGroup
        value={value}
        exclusive
        onChange={handleChange}
        size="small"
        aria-label="notification type filter"
      >
        <ToggleButton value="" aria-label="all">
          <AllInboxIcon fontSize="small" sx={{ mr: 0.5 }} />
          All
        </ToggleButton>
        <ToggleButton value="Event" aria-label="events">
          <EventIcon fontSize="small" sx={{ mr: 0.5 }} />
          Events
        </ToggleButton>
        <ToggleButton value="Result" aria-label="results">
          <SchoolIcon fontSize="small" sx={{ mr: 0.5 }} />
          Results
        </ToggleButton>
        <ToggleButton value="Placement" aria-label="placements">
          <WorkIcon fontSize="small" sx={{ mr: 0.5 }} />
          Placements
        </ToggleButton>
      </ToggleButtonGroup>
    </Box>
  );
}
