export type Message = {
  id: string;
  text: string;
  role: "user" | "assistant" | "system";
  createdAt: number;
};
