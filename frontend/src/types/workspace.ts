export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

export interface DocumentSummary {
  id: string;
  filename: string;
  size: string;
  status: "PENDING" | "PROCESSING" | "COMPLETED" | "FAILED";
}
