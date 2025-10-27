import { Box, Paper, Typography } from "@mui/material";
import { Message } from "../types";

export default function MessageBubble({ message }: { message: Message }) {
  const isUser = message.role === "user";
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: isUser ? "flex-end" : "flex-start",
        mb: 1,
      }}
    >
      <Paper sx={{ maxWidth: "70%", p: 1.5 }} elevation={1}>
        <Typography variant="body2">{message.text}</Typography>
      </Paper>
    </Box>
  );
}
