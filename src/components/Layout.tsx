import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  TextField,
  InputAdornment,
  IconButton,
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import HomeIcon from "@mui/icons-material/Home";
import MusicNoteIcon from "@mui/icons-material/MusicNote";
import WhatshotIcon from "@mui/icons-material/Whatshot";

const drawerWidth = 240;

export function Layout(props: {
  query: string;
  onQueryChange: (q: string) => void;
  children: React.ReactNode;
}) {
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const drawer = (
    <div className="h-full text-slate-100">
      <div className="border-b border-white/6 px-4 py-5">
        <Typography variant="overline" sx={{ letterSpacing: "0.24em", color: "#93c5fd" }}>
          Song App
        </Typography>
        <Typography variant="h6" sx={{ fontWeight: 900 }}>
          Blue Hour Mix
        </Typography>
      </div>

      <List sx={{ px: 1.5, py: 2, display: "grid", gap: 0.75 }}>
        <ListItemButton
          sx={{ borderRadius: 3, "&.Mui-selected, &:hover": { backgroundColor: "rgba(96,165,250,0.12)" } }}
          selected
        >
          <ListItemIcon sx={{ color: "#93c5fd", minWidth: 40 }}>
            <HomeIcon />
          </ListItemIcon>
          <ListItemText primary="Home" />
        </ListItemButton>

        <ListItemButton sx={{ borderRadius: 3, "&:hover": { backgroundColor: "rgba(96,165,250,0.08)" } }}>
          <ListItemIcon sx={{ color: "#7dd3fc", minWidth: 40 }}>
            <WhatshotIcon />
          </ListItemIcon>
          <ListItemText primary="Trending" />
        </ListItemButton>

        <ListItemButton sx={{ borderRadius: 3, "&:hover": { backgroundColor: "rgba(96,165,250,0.08)" } }}>
          <ListItemIcon sx={{ color: "#7dd3fc", minWidth: 40 }}>
            <MusicNoteIcon />
          </ListItemIcon>
          <ListItemText primary="Music" />
        </ListItemButton>
      </List>
    </div>
  );

  return (
    <div className="min-h-full bg-transparent text-zinc-100">
      <AppBar position="sticky" elevation={0}>
        <Toolbar className="flex gap-2">
          <IconButton
            edge="start"
            onClick={() => setMobileOpen(true)}
            sx={{ mr: 1, display: { md: "none" } }}
            aria-label="open drawer"
          >
            <MenuIcon />
          </IconButton>

          <Typography variant="h6" sx={{ fontWeight: 900, display: { xs: "none", sm: "block" } }}>
            Song App
          </Typography>

          <div className="mx-auto w-full max-w-2xl">
            <TextField
              variant="outlined"
              fullWidth
              size="small"
              placeholder="Search title, artist, album, or genre"
              value={props.query}
              onChange={(e) => props.onQueryChange(e.target.value)}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  )
                }
              }}
              sx={{
                "& .MuiInputBase-root": {
                  backgroundColor: "rgba(11, 24, 46, 0.88)",
                  color: "#eff6ff",
                  borderRadius: "999px"
                },
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: "rgba(96,165,250,0.12)"
                }
              }}
            />
          </div>
        </Toolbar>
      </AppBar>

      <Box
        sx={{
          display: "flex",
          minHeight: "calc(100vh - 65px)",
          background:
            "linear-gradient(180deg, rgba(9, 19, 37, 0.18) 0%, rgba(9, 19, 37, 0.08) 24%, rgba(9, 19, 37, 0) 45%)"
        }}
      >
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: "block", md: "none" },
            "& .MuiDrawer-paper": { width: drawerWidth, borderRightColor: "rgba(96,165,250,0.08)" }
          }}
        >
          {drawer}
        </Drawer>

        <Drawer
          variant="permanent"
          sx={{
            display: { xs: "none", md: "block" },
            "& .MuiDrawer-paper": {
              width: drawerWidth,
              boxSizing: "border-box",
              borderRightColor: "rgba(96,165,250,0.08)"
            }
          }}
          open
        >
          {drawer}
        </Drawer>

        <Box component="main" sx={{ flexGrow: 1, backgroundColor: "transparent" }}>
          <div className="mx-auto w-full max-w-7xl p-4 sm:p-6">{props.children}</div>
        </Box>
      </Box>
    </div>
  );
}
