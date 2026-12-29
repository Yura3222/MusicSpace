
"use client";

import TrackList from "@/components/TrackList";
import { useActions } from "@/hooks/useActions";
import { useTypedSelector } from "@/hooks/useTypedSelector";
import MainLayout from "@/layouts/MainLayout";
import { Button, Box, Card, Grid, Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import LibraryMusicRoundedIcon from "@mui/icons-material/LibraryMusicRounded";

export default function Index() {
  const { fetchTracks } = useActions();
  const router = useRouter();
  const { tracks, error } = useTypedSelector((state) => state.track);

  useEffect(() => {
    fetchTracks();
  }, []);

  if (error) {
    return (
      <MainLayout>
        <Typography color="error" sx={{ p: 4 }}>
          {error}
        </Typography>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
<Box
        sx={{
          width: "100%",
          maxWidth: 1100,
          mx: "auto",
          px: { xs: 2, md: 4 },
          py: 5,
        }}
      >
        <Card
          elevation={0}
          sx={{
            background: "#181820",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: 4,
            overflow: "hidden",
            color: "#fff",
          }}
        >
          {/* Header */}
          <Box
            sx={{
              p: { xs: 2.5, md: 4 },
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 2,
              borderBottom: "1px solid rgba(255,255,255,0.07)",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: 3,
                  background: "rgba(167,139,250,0.13)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <LibraryMusicRoundedIcon
                  sx={{ color: "#a78bfa", fontSize: 27 }}
                />
              </Box>

              <Box>
                <Typography
                  sx={{
                    fontSize: { xs: 23, md: 28 },
                    fontWeight: 700,
                    color: "#fff",
                  }}
                >
                  Track List
                </Typography>

                <Typography sx={{ color: "#777", fontSize: 13 }}>
                  Your music collection
                </Typography>
              </Box>
            </Box>

            <Button
              variant="contained"
              startIcon={<AddRoundedIcon />}
              onClick={() => router.push("/tracks/create")}
              sx={{
                background: "#9b7afa",
                color: "#fff",
                borderRadius: 2.5,
                px: 3,
                py: 1.2,
                textTransform: "none",
                fontWeight: 600,
                boxShadow: "none",
                "&:hover": {
                  background: "#8561e8",
                  boxShadow: "0 4px 20px rgba(155,122,250,0.25)",
                },
              }}
            >
              Upload Track
            </Button>
          </Box>

          {/* Tracks */}
          <Box sx={{ p: { xs: 1, md: 2 } }}>
            <TrackList tracks={tracks} />
          </Box>
        </Card>
      </Box>
  
    </MainLayout>
  );
}
