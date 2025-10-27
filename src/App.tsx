import React from "react";
import { Box } from "@mui/material";
import Sidebar from "./components/Sidebar";
import NewChat from "./components/NewChat";
import ChatWindow from "./components/chatWindow";
import { useChatStore } from "./store/chatStore";
import { Routes, Route } from "react-router-dom";

export default function App() {
  const active = useChatStore((s) => s.activeChatId);

  return (
    <Box
      sx={{
        display: "flex",
        width: {
          lg: 1440,
        },
        height: {
          lg: 680,
        },
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          borderRight: "1px solid rgba(0,0,0,0.08)",
          width: {
            lg: 336,
          },
          height: {
            md: 680,
          },
        }}
      >
        <Sidebar />
      </Box>

      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          top: "8px",
          width: {
            lg: 1104,
          },
          height: {
            md: 680,
          },
        }}
      >
        <Routes>
          <Route path="/" element={active ? <ChatWindow /> : <NewChat />} />
          <Route path="/library" element={<h1>Library</h1>} />
          <Route path="/history" element={<h1>History</h1>} />
          <Route path="/explore" element={<h1>Explore</h1>} />
        </Routes>
      </Box>
    </Box>
  );
}
