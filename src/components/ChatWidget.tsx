"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChatPanel } from "./ChatWidgetConvex";
import { hasConvex } from "./providers/ConvexClientProvider";
import { siteConfig } from "@/lib/static-data";

const ChatWidgetConvex = dynamic(
  () =>
    import("./ChatWidgetConvex").then((m) => m.ChatWidgetConvex),
  { ssr: false },
);

function getSessionId() {
  if (typeof window === "undefined") return "";
  let id = sessionStorage.getItem("chat-session-id");
  if (!id) {
    id = crypto.randomUUID();
    sessionStorage.setItem("chat-session-id", id);
  }
  return id;
}

const FALLBACK_REPLY = `ご質問ありがとうございます。詳しくはフロント（${siteConfig.phone.replace("TEL ", "")}）または館内案内の各メニューをご覧ください。`;

function ChatPanelLocal({ onClose }: { onClose: () => void }) {
  const [messages, setMessages] = useState<
    { role: "user" | "assistant"; content: string }[]
  >([]);
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    const text = input.trim();
    if (!text) return;
    setInput("");
    setMessages((prev) => [
      ...prev,
      { role: "user", content: text },
      { role: "assistant", content: FALLBACK_REPLY },
    ]);
  };

  return (
    <ChatPanel
      onClose={onClose}
      messages={messages}
      input={input}
      setInput={setInput}
      onSend={handleSend}
      sending={false}
      bottomRef={bottomRef}
    />
  );
}

export function ChatWidget() {
  const [hintVisible, setHintVisible] = useState(true);
  const [chatOpen, setChatOpen] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const convexEnabled = hasConvex();

  const openChat = useCallback(() => {
    setHintVisible(false);
    setSessionId((prev) => prev ?? getSessionId());
    setChatOpen(true);
  }, []);

  return (
    <>
      {chatOpen &&
        (convexEnabled && sessionId ? (
          <ChatWidgetConvex
            onClose={() => setChatOpen(false)}
            sessionId={sessionId}
          />
        ) : (
          <ChatPanelLocal onClose={() => setChatOpen(false)} />
        ))}

      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-1.5">
        <button
          type="button"
          onClick={openChat}
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#304E84] text-white shadow-lg transition-all hover:bg-[#243a63] hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#304E84] focus:ring-offset-2"
          aria-label="チャットを開く"
        >
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            />
          </svg>
        </button>

        {hintVisible && (
          <div className="relative max-w-[160px] rounded-lg border border-gray-200 bg-white px-3 py-2.5 pr-6 text-left text-[11px] leading-tight text-[#304E84] shadow-sm">
            <button
              type="button"
              className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded text-gray-400 hover:bg-gray-100 hover:text-gray-600"
              aria-label="閉じる"
              onClick={() => setHintVisible(false)}
            >
              <span className="text-base leading-none">×</span>
            </button>
            <p
              role="button"
              tabIndex={0}
              className="cursor-pointer whitespace-pre-line"
              onClick={openChat}
              onKeyDown={(e) => e.key === "Enter" && openChat()}
            >
              {`分からないことが\nありましたらこちらで\nお答えします。`}
            </p>
          </div>
        )}
      </div>
    </>
  );
}
