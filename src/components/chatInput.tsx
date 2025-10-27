import React, { useState } from "react";
import { Box, TextField, IconButton } from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import { useChatStore } from "../store/chatStore";

export default function ChatInput() {
  const [text, setText] = useState("");
  const send = useChatStore((s) => s.sendMessage);

  function handleSend() {
    if (!text.trim()) return;
    send(text.trim());
    setText("");
  }

  return (
    <Box sx={{ display: "flex", gap: 1 }}>
      <TextField
        fullWidth
        multiline
        maxRows={4}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Send a message..."
      />
      <IconButton onClick={handleSend} aria-label="send">
        <SendIcon />
      </IconButton>
    </Box>
  );
}
