import ReactMarkdown from "react-markdown";
import type { ChatMessage as Message } from "@/types/workspace";

export function ChatMessage({ message }: { message: Message }) {
  return (
    <article
      className={
        message.role === "user"
          ? "ml-auto max-w-[85%] rounded-xl bg-muted p-4"
          : "mr-auto max-w-[85%] rounded-xl border border-border p-4"
      }
    >
      <p className="mb-2 text-sm font-semibold">
        {message.role === "user" ? "You" : "Assistant"}
      </p>
      <div className="markdown break-words">
        {message.role === "assistant" ? (
          <ReactMarkdown>{message.content}</ReactMarkdown>
        ) : (
          <p>{message.content}</p>
        )}
      </div>
    </article>
  );
}
