import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import AddIcon from "@mui/icons-material/Add";
import { useChatStore } from "../store/chatStore";
import ShareIcon from "@mui/icons-material/Share";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";
import { Avatar } from "@mui/material";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";

export default function ButtonAppBar() {
  const createChat = useChatStore((s) => s.createChat);
  const chats = useChatStore((s) => s.chats);
  const setActive = useChatStore((s) => s.setActiveChat);

  return (
    <Box position="fixed" sx={{ flexGrow: 1, width: "1104px" }}>
      <AppBar position="static" color="default" elevation={0}>
        <Toolbar
          sx={{
            display: "flex",
            justifyContent: "space-between",
            backgroundColor: "white",
            borderBottom: "1px solid #f0f0f0",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Avatar
              src="/public/assets/openai.svg"
              alt="ChatGPT Logo"
              sx={{ width: 28, height: 28 }}
            />
            <Typography
              variant="body1"
              sx={{ display: "flex", alignItems: "center", fontWeight: 500 }}
            >
              ChatGPT 4
              <ArrowDropDownIcon
                fontSize="small"
                sx={{ color: "gray", ml: 0.2 }}
              />
            </Typography>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <IconButton size="small" sx={{ color: "gray" }}>
              <ShareIcon fontSize="small" />
            </IconButton>

            <IconButton size="small" sx={{ color: "gray" }}>
              <HelpOutlineIcon fontSize="small" />
            </IconButton>

            <Button
              startIcon={<AddIcon />}
              variant="contained"
              onClick={() => createChat()}
              sx={{
                borderRadius: "30px",
                textTransform: "none",
                fontWeight: 500,
                px: 2.5,
                py: 0.8,
                backgroundColor: "#2B64F6",
                boxShadow: "none",
                ":hover": { backgroundColor: "#1f54d8" },
              }}
            >
              New Chat
            </Button>
          </Box>
        </Toolbar>
      </AppBar>
    </Box>
  );
}
