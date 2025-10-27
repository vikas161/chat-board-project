import {
  Box,
  Typography,
  Avatar,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import { useChatStore } from "../store/chatStore";
import SearchBar from "./SearchBar";
import SidebarMenu from "./SidebarMenu";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import IconButton from "@mui/material/IconButton";

export default function Sidebar() {
  const createChat = useChatStore((s) => s.createChat);
  const chats = useChatStore((s) => s.chats);
  const setActive = useChatStore((s) => s.setActiveChat);

  return (
    <Box
      sx={{
        display: "flex",
        width: 336,
        borderRight: "1px solid rgba(0,0,0,0.08)",
        height: 680,
        p: 2,
        justifyContent: "space-between",
        gap: "10px",
        top: "32px",
        bottom: "10px",
        right: "20px",
        left: "20px",
        background: "#F8F9FC",
      }}
    >
      <Box
        sx={{
          position: "sticky",
          width: 336,
          height: 680,
          gap: "20px",
          display: "flex",
          flexDirection: "column",
          top: "32px",
          bottom: "10px",
          right: "20px",
          left: "20px",
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            width: "296",
            height: "716",
            gap: "6px",
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              width: 296,
              height: 60,
              bottom: "20px",
              position: "sticky",
            }}
          >
            <Avatar
              src="/public/assets/inteliq.svg"
              alt="ChatGPT Logo"
              sx={{ width: 36, height: 36 }}
            ></Avatar>

            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                color: "#1f1f1f",
                fontFamily: "Inter, sans-serif",
              }}
            >
              Inteliq
            </Typography>
          </Box>
          <Box sx={{ width: 296, height: 40, mt: 2 }}>
            <SearchBar />
          </Box>
          <Box
            sx={{
              width: 296,
              height: 240,
              bottom: "20px",
              gap: "4px",
              position: "sticky",
              display: "flex",
              mb: 3,
              flexDirection: "column",
            }}
          >
            <SidebarMenu />
          </Box>
          <Box
            sx={{
              width: 296,
              height: 316,
              right: "8px",
              left: "8px",
              gap: "8px",
              position: "sticky",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Typography variant="caption" sx={{ fontWeight: "bold" }}>
              Recent Chats
            </Typography>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: "4px",
                height: 291,
                width: 280,
              }}
            >
              <List dense>
                {Object.keys(chats).map((id) => (
                  <ListItem key={id} button onClick={() => setActive(id)}>
                    <ListItemText primary={` ${id.slice(0, 30)}`} />
                  </ListItem>
                ))}
              </List>
              <Typography
                variant="caption"
                sx={{ color: "#2063FF", fontWeight: "bold" }}
              >
                View All →{" "}
              </Typography>
            </Box>
          </Box>
        </Box>

        <Box
          sx={{
            width: 296,
            height: 139,
            gap: "12px",
            borderRadius: 2,
            position: "sticky",
            bottom: "20px",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              p: 2,
              borderRadius: 2,
              background: "linear-gradient(90deg, #f9f0ff 0%, #eef2ff 100%)",
              mb: 2,
              height: 67,
              width: 296,
              gap: "10px",
            }}
          >
            <Box
              sx={{
                width: "223",
                height: "43",
                gap: "4px",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <Typography variant="body2" sx={{ fontWeight: "bold" }}>
                Try Pro!
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Upgrade for smarter AI and more...
              </Typography>
            </Box>
            <RocketLaunchIcon sx={{ color: "#7289da" }} />
          </Box>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              p: 1.5,
              borderRadius: 2,
              bgcolor: "#fff",
              boxShadow: "0 0 4px rgba(0,0,0,0.1)",
              width: 296,
              height: 60,
              gap: "10px",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
              <Avatar alt="Lawrence Cruz" src="/public/assets/profile.jpg" />
              <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
                Lawrence Cruz
              </Typography>
            </Box>
            <IconButton size="small">
              <KeyboardArrowDownIcon />
            </IconButton>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
