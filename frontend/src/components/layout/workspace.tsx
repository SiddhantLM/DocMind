"use client";

import {
  BookOpen,
  FileText,
  LoaderCircle,
  Plus,
  Send,
  Settings,
  Upload,
} from "lucide-react";
import { type FormEvent, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { toast } from "sonner";
import { ChatMessage } from "@/components/chat/chat-message";
import { DocumentPanel } from "@/components/documents/document-panel";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useHealth } from "@/hooks/use-health";
import { api, apiError } from "@/services/api";
import type {
  ChatMessage as Message,
  DocumentSummary,
} from "@/types/workspace";

const appName = process.env.NEXT_PUBLIC_APP_NAME || "DocMind";
const documents: DocumentSummary[] = [];

export function Workspace() {
  const health = useHealth();
  const { setTheme } = useTheme();
  const [showSettings, setShowSettings] = useState(false);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [selected, setSelected] = useState<string[]>([]);
  const [pending, setPending] = useState(false);
  const [chatError, setChatError] = useState("");
  const upload = useRef<HTMLInputElement>(null);

  async function send(event: FormEvent) {
    event.preventDefault();
    const content = draft.trim();
    if (!content || pending) return;
    setMessages((previous) => [
      ...previous,
      { id: crypto.randomUUID(), role: "user", content },
    ]);
    setDraft("");
    setPending(true);
    setChatError("");
    try {
      await api.post("/chat", { question: content, document_ids: selected });
    } catch (error) {
      setChatError(apiError(error));
      toast.error("Chat request failed");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[15rem_minmax(0,1fr)_18rem]">
      <aside
        aria-label="Workspace"
        className="flex flex-col gap-5 border-b border-border bg-muted p-5 lg:border-r lg:border-b-0"
      >
        <div className="flex items-center gap-3 text-xl font-semibold">
          <span className="rounded-lg bg-primary p-2 text-primary-foreground">
            <BookOpen aria-hidden="true" className="size-5" />
          </span>
          {appName}
        </div>
        <div className="grid grid-cols-2 gap-2 lg:grid-cols-1">
          <Button
            disabled={pending}
            onClick={() => {
              setMessages([]);
              setChatError("");
              setDraft("");
            }}
          >
            <Plus aria-hidden="true" className="size-4" />
            New conversation
          </Button>
          <Button variant="outline" onClick={() => upload.current?.click()}>
            <Upload aria-hidden="true" className="size-4" />
            Upload document
          </Button>
          <input
            ref={upload}
            hidden
            type="file"
            accept=".pdf,application/pdf"
            onChange={async (event) => {
              const file = event.currentTarget.files?.[0];
              event.currentTarget.value = "";
              if (!file) return;
              const data = new FormData();
              data.append("file", file);
              try {
                await api.post("/documents/upload", data);
              } catch (error) {
                toast.error(apiError(error));
              }
            }}
          />
        </div>
        <section>
          <h2 className="text-sm font-semibold">Uploaded documents</h2>
          <p className="mt-1 text-sm text-muted-foreground">No uploads yet</p>
        </section>
        <section>
          <h2 className="text-sm font-semibold">Conversation history</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            No saved conversations
          </p>
        </section>
        <div className="mt-auto">
          <Button
            variant="outline"
            aria-expanded={showSettings}
            aria-controls="theme-settings"
            onClick={() => setShowSettings(!showSettings)}
          >
            <Settings aria-hidden="true" className="size-4" />
            Settings
          </Button>
          <div id="theme-settings" hidden={!showSettings} className="mt-2">
            <p className="mb-2 text-sm font-semibold">Appearance</p>
            <div className="flex flex-wrap gap-1">
              {["light", "dark", "system"].map((theme) => (
                <Button
                  key={theme}
                  variant="outline"
                  className="capitalize"
                  onClick={() => setTheme(theme)}
                >
                  {theme}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </aside>

      <main className="flex min-h-[66dvh] min-w-0 flex-col lg:min-h-dvh">
        <header className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-5 py-4">
          <span className="text-sm font-semibold">{appName} workspace</span>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span role="status">
              {health.isPending
                ? "Checking API…"
                : health.isError
                  ? "API unavailable"
                  : "API connected"}
            </span>
            {health.isError && (
              <Button variant="outline" onClick={() => void health.refetch()}>
                Retry
              </Button>
            )}
          </div>
        </header>
        <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center gap-4 p-6">
          {messages.length === 0 ? (
            <section className="mx-auto max-w-lg text-center">
              <FileText
                aria-hidden="true"
                className="mx-auto mb-5 size-10 text-primary"
              />
              <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Ask your documents
              </h1>
              <p className="mt-3 text-muted-foreground">
                Document processing and AI answers are planned for Phase 1.
              </p>
            </section>
          ) : (
            <div aria-label="Chat messages" role="log" className="space-y-4">
              {messages.map((message) => (
                <ChatMessage key={message.id} message={message} />
              ))}
            </div>
          )}
          {pending && (
            <p role="status" className="flex items-center gap-2">
              <LoaderCircle
                aria-hidden="true"
                className="size-4 animate-spin"
              />
              Sending question…
            </p>
          )}
          {chatError && (
            <p
              role="alert"
              className="rounded-lg border border-border bg-muted p-3"
            >
              {chatError}
            </p>
          )}
        </div>
        <form onSubmit={send} className="mx-auto w-full max-w-3xl px-5 pb-5">
          <label htmlFor="question" className="sr-only">
            Question
          </label>
          <div className="flex items-end gap-2 rounded-xl border border-border p-2">
            <Textarea
              id="question"
              rows={2}
              value={draft}
              placeholder="Ask a question…"
              onChange={(event) => setDraft(event.target.value)}
            />
            <Button type="submit" disabled={pending || !draft.trim()}>
              <Send aria-hidden="true" className="size-4" />
              Send
            </Button>
          </div>
        </form>
      </main>

      <DocumentPanel
        documents={documents}
        selected={selected}
        onSelect={(id) =>
          setSelected((previous) =>
            previous.includes(id)
              ? previous.filter((item) => item !== id)
              : [...previous, id],
          )
        }
        onDelete={async (id) => {
          try {
            await api.delete(`/documents/${encodeURIComponent(id)}`);
          } catch (error) {
            toast.error(apiError(error));
          }
        }}
      />
    </div>
  );
}
