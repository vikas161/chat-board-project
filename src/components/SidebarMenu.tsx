import {
  Box,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
} from "@mui/material";
import ChatBubbleIcon from "@mui/icons-material/ChatBubble";
import FolderIcon from "@mui/icons-material/Folder";
import HistoryIcon from "@mui/icons-material/History";
import PublicIcon from "@mui/icons-material/Public";
import { useMenuStore } from "../store/menuStore";
import { useNavigate } from "react-router-dom";

const menuItems = [
  {
    key: "home",
    label: "Home",
    icon: <ChatBubbleIcon />,
    shortcut: "⌘ H",
    path: "/",
  },
  {
    key: "library",
    label: "Library",
    icon: <FolderIcon />,
    shortcut: "⌘ T",
    path: "/library",
  },
  {
    key: "history",
    label: "History",
    icon: <HistoryIcon />,
    shortcut: "⌘ G",
    path: "/history",
  },
  {
    key: "explore",
    label: "Explore",
    icon: <PublicIcon />,
    shortcut: "⌘ L",
    path: "/explore",
  },
];

export default function SidebarMenu() {
  const active = useMenuStore((s) => s.active);
  const setActive = useMenuStore((s) => s.setActive);
  const navigate = useNavigate();

  const handleClick = (key: string, path: string) => {
    setActive(key as any);
    navigate(path);
  };

  return (
    <Box sx={{ width: "100%", mt: 2 }}>
      <List>
        {menuItems.map((item) => (
          <ListItemButton
            key={item.key}
            onClick={() => handleClick(item.key, item.path)}
            sx={{
              borderRadius: "12px",
              mb: 1,
              backgroundColor: active === item.key ? "#eef4ff" : "transparent",
              "&:hover": {
                backgroundColor: active === item.key ? "#e4edff" : "#f5f5f5",
              },
            }}
          >
            <ListItemIcon
              sx={{
                color: active === item.key ? "#2563eb" : "gray",
                minWidth: "40px",
              }}
            >
              {item.icon}
            </ListItemIcon>
            <ListItemText
              primary={
                <Typography
                  sx={{
                    fontWeight: active === item.key ? 600 : 500,
                    color: active === item.key ? "#2563eb" : "gray",
                  }}
                >
                  {item.label}
                </Typography>
              }
            />
            <Typography variant="body2" sx={{ color: "gray", mr: 1 }}>
              {item.shortcut}
            </Typography>
          </ListItemButton>
        ))}
      </List>
    </Box>
  );
}
