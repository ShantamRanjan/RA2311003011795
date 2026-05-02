import type { Metadata } from "next";
import ThemeRegistry from "./theme-registry";
import Navbar from "@/components/Navbar";
import Box from "@mui/material/Box";

export const metadata: Metadata = {
  title: "Campus Notifications",
  description: "AFFORD Campus Notifications Microservice - Frontend",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ThemeRegistry>
          <Navbar />
          <Box component="main" sx={{ minHeight: "100vh", bgcolor: "background.default", pt: 2, pb: 6 }}>
            {children}
          </Box>
        </ThemeRegistry>
      </body>
    </html>
  );
}
