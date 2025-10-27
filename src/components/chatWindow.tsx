import { Box, Typography, IconButton } from "@mui/material";
import { useChatStore } from "../store/chatStore";
import MessageBubble from "./MessageBubble";
import ButtonAppBar from "./ButtonAppBar";
import ChatInput from "./chatInput";
import React, {
  useState,
  useRef,
  useEffect,
  MutableRefObject,
  DragEvent,
} from "react";
import AttachFileIcon from "@mui/icons-material/AttachFile";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import DeleteIcon from "@mui/icons-material/Delete";
import RemoveIcon from "@mui/icons-material/Remove";
import AddIcon from "@mui/icons-material/Add";

interface FileItem {
  id: string;
  name: string;
  size: number;
  type: string;
  file: File;
}

interface FilesByChat {
  [chatId: string]: FileItem[];
}

export default function ChatWindow(): JSX.Element {
  const active = useChatStore((s) => s.activeChatId);
  const chats = useChatStore((s) => s.chats);

  const [filesByChat, setFilesByChat] = useState<FilesByChat>({});
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [showDropdown, setShowDropdown] = useState<boolean>(false);

  const dropRef = useRef<HTMLDivElement | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const chatId = active;

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setShowDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const el = dropRef.current;
    if (!el) return;

    function onDragOver(e: DragEvent<HTMLDivElement>) {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(true);
    }
    function onDragLeave(e: DragEvent<HTMLDivElement>) {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(false);
    }
    function onDrop(e: DragEvent<HTMLDivElement>) {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(false);

      const dt = e.dataTransfer;
      if (!dt || !dt.files || dt.files.length === 0) return;
      const filesArr = Array.from(dt.files);

      setFilesByChat((prev) => {
        const copy = { ...(prev || {}) };
        const list = copy[chatId] ? [...copy[chatId]] : [];
        for (const f of filesArr) {
          list.push({
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
            name: f.name,
            size: f.size,
            type: f.type,
            file: f,
          });
        }
        copy[chatId] = list;
        return copy;
      });
    }

    el.addEventListener("dragover", onDragOver as any);
    el.addEventListener("dragleave", onDragLeave as any);
    el.addEventListener("drop", onDrop as any);

    return () => {
      el.removeEventListener("dragover", onDragOver as any);
      el.removeEventListener("dragleave", onDragLeave as any);
      el.removeEventListener("drop", onDrop as any);
    };
  }, [chatId]);

  const filesForChat = filesByChat[chatId] || [];

  function removeFile(fileId: string) {
    setFilesByChat((prev) => {
      const copy = { ...(prev || {}) };
      const list = (copy[chatId] || []).filter((f) => f.id !== fileId);
      copy[chatId] = list;
      return copy;
    });
  }

  function removeAllFiles() {
    setFilesByChat((prev) => {
      const copy = { ...(prev || {}) };
      delete copy[chatId];
      return copy;
    });
  }

  if (!active) {
    return (
      <Box sx={{ p: 6 }}>
        <Typography variant="h6">No conversation selected</Typography>
      </Box>
    );
  }

  const messages = chats[active] || [];

  return (
    <Box
      sx={{
        width: 1185,
        height: 680,
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* HEADER */}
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

      {/* CHAT MESSAGES */}
      <Box sx={{ flex: 1, overflow: "auto", p: 3 }}>
        {messages.map((m: any) => (
          <MessageBubble key={m.id} message={m} />
        ))}
      </Box>

      {/* ATTACH / DROP ZONE */}
      <div
        ref={dropRef}
        data-testid="chat-dropzone"
        style={{
          border: isDragging ? "2px dashed #4A90E2" : "1px solid #ddd",
          borderRadius: 8,
          padding: 12,
          minHeight: 80,
        }}
      >
        {isDragging ? (
          <div style={{ fontSize: 14, color: "#333" }}>
            Release to attach files
          </div>
        ) : (
          <Box
            sx={{
              position: "sticky",
              bottom: 0,
              backgroundColor: "white",
              p: 2,
              borderTop: "1px solid #e0e0e0",
            }}
          >
            <ChatInput />
          </Box>
        )}

        {/* ATTACH ICONS */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{ position: "relative" }}>
            <IconButton size="small" onClick={() => setShowDropdown((s) => !s)}>
              <AttachFileIcon color="primary" />
            </IconButton>
            <IconButton size="small">
              <CameraAltIcon color="action" />
            </IconButton>
            {showDropdown && (
              <div
                ref={dropdownRef}
                style={{
                  position: "absolute",
                  right: 0,
                  marginTop: 8,
                  minWidth: 220,
                  maxWidth: 320,
                  background: "#fff",
                  border: "1px solid #ddd",
                  boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
                  borderRadius: 8,
                  zIndex: 2000,
                  padding: 8,
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 1,
                  }}
                >
                  <Typography
                    variant="subtitle2"
                    sx={{ fontWeight: 600, color: "text.primary" }}
                  >
                    Attached Files
                  </Typography>

                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <IconButton size="small" onClick={removeAllFiles}>
                      <DeleteIcon color="action" fontSize="small" />
                    </IconButton>

                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 0.5,
                        bgcolor: "rgba(0,0,255,0.05)",
                        borderRadius: 3,
                        px: 1,
                        py: 0.3,
                      }}
                    >
                      <Typography
                        variant="body2"
                        sx={{ color: "primary.main", fontWeight: 500 }}
                      >
                        Add
                      </Typography>
                      <AddIcon sx={{ fontSize: 16, color: "primary.main" }} />
                    </Box>
                  </Box>
                </Box>

                {filesForChat.length === 0 ? (
                  <div style={{ fontSize: 13, color: "#666" }}>
                    No files attached
                  </div>
                ) : (
                  <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                    {filesForChat.map((f) => (
                      <li
                        key={f.id}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          padding: "6px 4px",
                          borderRadius: 6,
                        }}
                      >
                        <div
                          style={{
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                            maxWidth: 180,
                          }}
                        >
                          {f.name}
                        </div>

                        <div style={{ marginLeft: 8, display: "flex", gap: 8 }}>
                          <button
                            onClick={() => {
                              try {
                                const url = URL.createObjectURL(f.file);
                                const a = document.createElement("a");
                                a.href = url;
                                a.download = f.name;
                                document.body.appendChild(a);
                                a.click();
                                a.remove();
                                URL.revokeObjectURL(url);
                              } catch (err) {
                                console.error("Download failed", err);
                              }
                            }}
                            title="Download file"
                            style={{
                              border: "none",
                              background: "transparent",
                              cursor: "pointer",
                            }}
                          >
                            ⬇️
                          </button>
                          <button
                            onClick={() => removeFile(f.id)}
                            title="Remove file"
                            style={{
                              border: "none",
                              background: "transparent",
                              cursor: "pointer",
                            }}
                          >
                            <RemoveIcon fontSize="small" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </Box>
  );
}
