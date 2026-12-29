"use client";

import * as React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  Divider,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import LibraryMusicRoundedIcon from "@mui/icons-material/LibraryMusicRounded";
import AlbumRoundedIcon from "@mui/icons-material/AlbumRounded";
import MusicNoteRoundedIcon from "@mui/icons-material/MusicNoteRounded";

import { useRouter, usePathname } from "next/navigation";

const menuItems = [
  { text: "Main", href: "/", icon: <HomeRoundedIcon /> },
  { text: "Track List", href: "/tracks", icon: <LibraryMusicRoundedIcon /> },
  { text: "Album List", href: "/albums", icon: <AlbumRoundedIcon /> },
];

export default function Navbar() {
  const [open, setOpen] = React.useState(false);
  const router = useRouter();
  const pathname = usePathname();

  const handleDrawerClose = () => setOpen(false);

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          background: "rgba(18, 18, 24, 0.92)",
          backdropFilter: "blur(15px)",
          borderBottom: "1px solid rgba(255,255,255,0.07)",
        }}
      >
        <Toolbar sx={{ minHeight: "70px !important", px: 3 }}>
          <IconButton
            onClick={() => setOpen(true)}
            sx={{
              color: "#b69aff",
              mr: 2,
              "&:hover": {
                backgroundColor: "rgba(155,122,250,0.12)",
              },
            }}
          >
            <MenuIcon fontSize="medium" />
          </IconButton>

          <Box
            onClick={() => router.push("/")}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.2,
              cursor: "pointer",
            }}
          >
            <MusicNoteRoundedIcon sx={{ color: "#a78bfa", fontSize: 30 }} />

            <Typography
              sx={{
                color: "#fff",
                fontSize: 20,
                fontWeight: 700,
                letterSpacing: 1,
              }}
            >
              Music<span style={{ color: "#a78bfa" }}>Space</span>
            </Typography>
          </Box>

          <Box sx={{ flexGrow: 1 }} />

          <Typography
            sx={{
              color: "#777",
              fontSize: 12,
              letterSpacing: 2,
              display: { xs: "none", sm: "block" },
            }}
          >
            YOUR MUSIC. YOUR WORLD.
          </Typography>
        </Toolbar>
      </AppBar>

      <Drawer
        anchor="left"
        open={open}
        onClose={handleDrawerClose}
        slotProps={{
    paper: {
        sx: {
            width: 280,
            background: '#15151d',
            color: '#fff',
            borderRight: '1px solid rgba(255,255,255,0.08)',
        },
    },
}}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            px: 2.5,
            py: 2.5,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <MusicNoteRoundedIcon sx={{ color: "#a78bfa", fontSize: 28 }} />

            <Typography sx={{fontWeight:700, fontSize:'18px'}}>
              MusicSpace
            </Typography>
          </Box>

          <IconButton
            onClick={handleDrawerClose}
            sx={{
              color: "#999",
              "&:hover": { color: "#fff" },
            }}
          >
            <CloseIcon />
          </IconButton>
        </Box>

        <Divider sx={{ borderColor: "rgba(255,255,255,0.08)" }} />

        <Typography
          sx={{
            color: "#666",
            fontSize: 11,
            letterSpacing: 2,
            fontWeight: 700,
            px: 3,
            pt: 3,
            pb: 1.5,
          }}
        >
          MENU
        </Typography>

        <List sx={{ px: 1.5 }}>
          {menuItems.map(({ text, href, icon }) => {
            const active = pathname === href;

            return (
              <ListItem key={href} disablePadding sx={{ mb: 0.7 }}>
                <ListItemButton
                  selected={active}
                  onClick={() => {
                    handleDrawerClose();
                    router.push(href);
                  }}
                  sx={{
                    borderRadius: 2,
                    py: 1.5,
                    color: active ? "#b69aff" : "#aaa",
                    backgroundColor: active
                      ? "rgba(155,122,250,0.13)"
                      : "transparent",

                    "&.Mui-selected": {
                      backgroundColor: "rgba(155,122,250,0.13)",
                    },

                    "&.Mui-selected:hover": {
                      backgroundColor: "rgba(155,122,250,0.2)",
                    },

                    "&:hover": {
                      backgroundColor: "rgba(255,255,255,0.06)",
                      color: "#fff",
                    },
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: 42,
                      color: active ? "#a78bfa" : "#777",
                    }}
                  >
                    {icon}
                  </ListItemIcon>

                  <ListItemText
    primary={text}
    slotProps={{
        primary: {
            sx: {
                fontSize: 14,
                fontWeight: active ? 700 : 500,
            },
        },
    }}
/>
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>

        <Box sx={{ flexGrow: 1 }} />

        <Divider sx={{ borderColor: "rgba(255,255,255,0.08)" }} />

        <Box sx={{ px: 3, py: 2.5 }}>
          <Typography
            sx={{
              color: "#666",
              fontSize: 11,
              letterSpacing: 1,
            }}
          >
            Developed by Yurii Zhukevych
          </Typography>
        </Box>
      </Drawer>
    </>
  );
}
