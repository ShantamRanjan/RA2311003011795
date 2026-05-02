"use client";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import { TOP_N_OPTIONS, type TopN } from "@/types";

interface Props {
  topN: TopN;
  onChange: (n: TopN) => void;
}

export default function PriorityControls({ topN, onChange }: Props) {
  const handleChange = (_: React.MouseEvent<HTMLElement>, value: number | null) => {
    if (value !== null) onChange(value as TopN);
  };

  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
      <Typography variant="body2" color="text.secondary" fontWeight={500}>
        Show top:
      </Typography>
      <ToggleButtonGroup value={topN} exclusive onChange={handleChange} size="small">
        {TOP_N_OPTIONS.map((n) => (
          <ToggleButton key={n} value={n}>
            {n}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
    </Box>
  );
}
