import React, { useState, useRef, useEffect, DragEvent } from "react";
import { Box, Paper, Typography, TextField, IconButton } from "@mui/material";
import StarIcon from "@mui/icons-material/Star";
import SendIcon from "@mui/icons-material/Send";
import AttachFileIcon from "@mui/icons-material/AttachFile";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import DeleteIcon from "@mui/icons-material/Delete";
import RemoveIcon from "@mui/icons-material/Remove";
import { useChatStore } from "../store/chatStore";
import ButtonAppBar from "./ButtonAppBar";

interface FileItem {
  id: string;
  name: string;
  file: File;
}

export default function NewChat() {
  const createChat = useChatStore((s) => s.createChat);
  const setActive = useChatStore((s) => s.setActiveChat);

  const [text, setText] = useState("");
  const [attachments, setAttachments] = useState<FileItem[]>([]);
  const [showAttachments, setShowAttachments] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const dropRef = useRef<HTMLDivElement | null>(null);
  const textFieldRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const el = dropRef.current;
    if (!el) return;

    const onDragOver = (e: DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(true);
    };
    const onDragLeave = (e: DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(false);
    };
    const onDrop = (e: DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(false);
      const files = Array.from(e.dataTransfer.files);
      addFiles(files);
    };

    el.addEventListener("dragover", onDragOver as any);
    el.addEventListener("dragleave", onDragLeave as any);
    el.addEventListener("drop", onDrop as any);

    return () => {
      el.removeEventListener("dragover", onDragOver as any);
      el.removeEventListener("dragleave", onDragLeave as any);
      el.removeEventListener("drop", onDrop as any);
    };
  }, []);

  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      const target = e.target as HTMLElement;
      const isInsideTextField = textFieldRef.current?.contains(target) || false;

      if (!isInsideTextField) return;

      const files = Array.from(e.clipboardData?.files || []);
      if (files.length > 0) {
        e.preventDefault();
        addFiles(files);
        if (!showAttachments) setShowAttachments(true);
      }
    };

    window.addEventListener("paste", handlePaste);
    return () => window.removeEventListener("paste", handlePaste);
  }, [showAttachments]);

  const addFiles = (files: File[]) => {
    setAttachments((prev) => [
      ...prev,
      ...files.map((f) => ({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
        name: f.name,
        file: f,
      })),
    ]);
  };

  const removeFile = (id: string) =>
    setAttachments((prev) => prev.filter((f) => f.id !== id));

  const removeAllFiles = () => setAttachments([]);

  const handleSend = () => {
    if (text.trim() === "") return;
    const id = createChat(text);
    setActive(id);
    const store = require("../store/chatStore");
    const s = store.useChatStore.getState();
    s.sendMessage(text);
  };

  return (
    <Box
      ref={dropRef}
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "50px",
        backgroundColor: "#FDFDFD",
        borderTop: "1px solid #e0e0e0",
        borderLeft: "1px solid #e0e0e0",
        borderTopLeftRadius: "24px",
        width: { lg: 1185 },
        height: { md: 680 },
        position: "relative",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          width: "1104px",
          height: "68px",
          borderBottom: "1px solid #e0e0e0",
          pt: 3,
          pb: 3,
          pr: 6,
          pl: 6,
        }}
      >
        <ButtonAppBar />
      </Box>

      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          width: "692px",
          height: "424px",
          gap: "38px",
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            width: "456px",
            alignItems: "flex-start",
          }}
        >
          <Typography
            variant="h4"
            sx={{ fontWeight: "bold", mb: 1, textAlign: "center" }}
          >
            👋 Hi Laurence!
          </Typography>
          <Typography
            variant="h3"
            sx={{ color: "#1f2937", alignItems: "flex-start" }}
          >
            What do you want to learn today?
          </Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            width: "692px",
            height: "236px",
            gap: 4,
          }}
        >
          {[
            "Give me a concise summary of this meeting transcript",
            "Write a product description for a minimalist smartwatch",
            "Provide a polite response to a customer asking for a refund",
          ].map((textOption, i) => (
            <Paper
              key={i}
              onClick={() => setText(textOption)}
              sx={{
                flex: 1,
                p: 2,
                minHeight: 120,
                borderRadius: 3,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                background: "linear-gradient(90deg, #f9f0ff 0%, #eef2ff 100%)",
                border: "1px solid #E0E0E0",
                transition: "all 0.2s ease-in-out",
                cursor: "pointer",
                "&:hover": { boxShadow: 4 },
              }}
              elevation={0}
            >
              <IconButton
                size="small"
                sx={{ alignSelf: "flex-start", color: "#9CA3AF" }}
              >
                <StarIcon fontSize="small" />
              </IconButton>
              <Typography sx={{ mt: 1 }}>{textOption}</Typography>
            </Paper>
          ))}
        </Box>
      </Box>

      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          width: "692px",
          border: "1px solid #e0e0e0",
          borderRadius: 4,
          position: "fixed",
          bottom: 0,
          p: 2,
          backgroundColor: "#fff",
          gap: 1.5,
        }}
      >
        <TextField
          inputRef={textFieldRef}
          fullWidth
          multiline
          minRows={2}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={
            isDragging ? "Drop files here..." : "Ask me a question..."
          }
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: "16px",
            },
            "& fieldset": { borderColor: "#E0E0E0" },
          }}
        />

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            px: 1,
          }}
        >
          <Box sx={{ display: "flex", gap: 1 }}>
            <IconButton onClick={() => setShowAttachments((s) => !s)}>
              <AttachFileIcon />
            </IconButton>
            <IconButton>
              <CameraAltIcon />
            </IconButton>
          </Box>

          <IconButton
            onClick={handleSend}
            sx={{
              backgroundColor: "#E9F0FF",
              color: "#007BFF",
              "&:hover": { backgroundColor: "#d8e6ff" },
            }}
          >
            <SendIcon />
          </IconButton>
        </Box>

        {showAttachments && (
          <Paper
            elevation={4}
            sx={{
              position: "absolute",
              bottom: "110px",
              left: "0px",
              width: "320px",
              borderRadius: "12px",
              border: "1px solid #E0E0E0",
              p: 2,
              backgroundColor: "#fff",
              boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
              zIndex: 20,
            }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 1.5,
              }}
            >
              <Typography variant="subtitle2" fontWeight="600">
                Attached Files
              </Typography>

              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <IconButton
                  size="small"
                  onClick={removeAllFiles}
                  sx={{
                    backgroundColor: "#f5f6fa",
                    color: "#007BFF",
                    "&:hover": { backgroundColor: "#eef3ff" },
                  }}
                >
                  <DeleteIcon fontSize="small" />
                </IconButton>

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    backgroundColor: "#f5f6fa",
                    px: 1.5,
                    py: 0.5,
                    borderRadius: "20px",
                    color: "#007BFF",
                    fontSize: "13px",
                    fontWeight: 500,
                    cursor: "pointer",
                    "&:hover": { backgroundColor: "#eef3ff" },
                  }}
                >
                  Add&nbsp;
                  <Typography
                    component="span"
                    sx={{
                      fontWeight: "bold",
                      fontSize: "16px",
                      lineHeight: "16px",
                      position: "relative",
                      top: "-1px",
                    }}
                  >
                    +
                  </Typography>
                </Box>
              </Box>
            </Box>

            <Box
              sx={{
                borderTop: "1px solid #eee",
                pt: 1,
                display: "flex",
                flexDirection: "column",
                gap: 1,
                maxHeight: "160px",
                overflowY: "auto",
              }}
            >
              {attachments.length === 0 ? (
                <Typography
                  variant="body2"
                  sx={{ color: "#888", textAlign: "center", py: 2 }}
                >
                  No files attached
                </Typography>
              ) : (
                attachments.map((f) => (
                  <Box
                    key={f.id}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <AttachFileIcon sx={{ fontSize: 16, color: "#9CA3AF" }} />
                      <Typography
                        variant="body2"
                        sx={{
                          textOverflow: "ellipsis",
                          overflow: "hidden",
                          whiteSpace: "nowrap",
                          maxWidth: "160px",
                        }}
                      >
                        {f.name}
                      </Typography>
                    </Box>
                    <IconButton size="small" onClick={() => removeFile(f.id)}>
                      <RemoveIcon fontSize="small" />
                    </IconButton>
                  </Box>
                ))
              )}
            </Box>
          </Paper>
        )}
      </Box>
    </Box>
  );
}
