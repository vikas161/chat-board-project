import React, { useEffect, useState } from "react";
import { Box, InputBase, Typography, Paper, Modal, IconButton, Card } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { useChatStore } from "../store/chatStore";

const SearchBar: React.FC = () => {
  const [query, setQuery] = useState("");
  const [filteredChats, setFilteredChats] = useState<Record<string, any>>({});
  const [open, setOpen] = useState(false);

  const chats = useChatStore((s) => s.chats);
  const setActiveChat = useChatStore((s) => s.setActiveChat);

  useEffect(() => {
    if (query.trim().length >= 1) {
      const result: Record<string, any> = {};
      Object.keys(chats).forEach((chatTitle) => {
        if (chatTitle.toLowerCase().includes(query.toLowerCase())) {
          result[chatTitle] = chats[chatTitle];
        }
      });
      setFilteredChats(result);
    } else {
      setFilteredChats(chats); 
    }
  }, [query, chats]);

  const handleChatClick = (chatTitle: string) => {
    setActiveChat(chatTitle);
    setOpen(false); 
  };

  return (
    <>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          width: "100%",
          maxWidth: 400,
          borderRadius: 3,
          backgroundColor: "#f5f6fa",
          boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
          px: 1,
          cursor: "text",
        }}
        onClick={() => setOpen(true)}
      >
        <InputBase
          placeholder="Search..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          sx={{ ml: 1, flex: 1, fontSize: 16, color: "#333" }}
        />
        <IconButton sx={{ p: "10px", color: "#2563eb" }}>
          <SearchIcon />
        </IconButton>
      </Box>

      <Modal open={open} onClose={() => setOpen(false)}>
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "450px",
            maxHeight: "70vh",
            bgcolor: "background.paper",
            boxShadow: 24,
            borderRadius: 3,
            p: 3,
            display: "flex",
            flexDirection: "column",
            overflowY: "auto",
          }}
        >
          
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              mb: 2,
              borderRadius: 2,
              backgroundColor: "#f5f6fa",
              px: 1,
              py: 0.5,
            }}
          >
            <InputBase
              autoFocus
              placeholder="Search..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              sx={{ ml: 1, flex: 1, fontSize: 16, color: "#333" }}
            />
            <IconButton sx={{ p: "6px", color: "#2563eb" }}>
              <SearchIcon />
            </IconButton>
          </Box>
          {Object.keys(filteredChats).length === 0 ? (
            <Typography sx={{ fontSize: 14, color: "gray" }}>
              No chats found...
            </Typography>
          ) : (
            Object.keys(filteredChats).map((chatTitle) => (
             
               <Paper 
                key={chatTitle}
                onClick={() => handleChatClick(chatTitle)}
                sx={{
                  p: 1,
                  mb: 1,
                  cursor: "pointer",
                  borderRadius: 2,
                  "&:hover": { backgroundColor: "#eef3ff" },
                }}
              >
                <Typography sx={{ fontSize: 14}}>{chatTitle}</Typography>
               </Paper> 
            ))
          )}
        </Box>
      </Modal>
    </>
  );
};

export default SearchBar;  