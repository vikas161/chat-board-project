import create from "zustand";
import { Message } from "../types";
import { v4 as uuid } from "uuid";

type ChatState = {
  chats: Record<string, Message[]>;
  activeChatId: string | null;
  createChat: (title?: string) => string;
  setActiveChat: (id: string) => void;
  sendMessage: (text: string) => void;
  receiveAssistant: (chatId: string, text?: string) => void;
};

export const useChatStore = create<ChatState>((set, get) => ({
  chats: {},
  activeChatId: null,
  createChat: (title = "") => {
    const id = title;
    const firstMsg: Message = {
      id: uuid(),
      text: title,
      role: "user",
      createdAt: Date.now(),
    };
    const assistantMsg: Message = {
      id: uuid(),
      text: "Hii I am ChatBot.",
      role: "assistant",
      createdAt: Date.now(),
    };

    set((s) => ({
      chats: { ...s.chats, [id]: [firstMsg, assistantMsg] },
      activeChatId: id,
    }));
    return id;
  },
  setActiveChat: (id) => set({ activeChatId: id }),
  sendMessage: (text) => {
    const id = get().activeChatId;
    if (!id) return;
    const msg: Message = {
      id: uuid(),
      text,
      role: "user",
      createdAt: Date.now(),
    };
    set((s) => ({
      chats: { ...s.chats, [id]: [...(s.chats[id] || []), msg] },
    }));
    setTimeout(() => get().receiveAssistant(id), 700);
  },
  receiveAssistant: (chatId, text) => {
    const replyText = text ?? "Hii I am ChatBot.";
    const msg: Message = {
      id: uuid(),
      text: replyText,
      role: "assistant",
      createdAt: Date.now(),
    };
    set((s) => ({
      chats: { ...s.chats, [chatId]: [...(s.chats[chatId] || []), msg] },
    }));
  },
}));
