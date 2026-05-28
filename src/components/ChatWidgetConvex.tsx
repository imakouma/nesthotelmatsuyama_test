"use client";

import { useEffect, useRef, useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { SITE_ID } from "@/lib/static-data";

type Message = { role: "user" | "assistant"; content: string };

type Props = {
  onClose: () => void;
  sessionId: string;
};

export function ChatWidgetConvex({ onClose, sessionId }: Props) {
  const messages = useQuery(api.chat.listMessages, {
    sessionId,
    siteId: SITE_ID,
  });
  const sendMessage = useMutation(api.chat.sendMessage);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    const text = input.trim();
    if (!text || sending) return;
    setSending(true);
    setInput("");
    try {
      await sendMessage({ sessionId, content: text, siteId: SITE_ID });
    } finally {
      setSending(false);
    }
  };

  return (
    <ChatPanel
      onClose={onClose}
      messages={(messages ?? []) as Message[]}
      input={input}
      setInput={setInput}
      onSend={handleSend}
      sending={sending}
      bottomRef={bottomRef}
    />
  );
}

export function ChatPanel({
  onClose,
  messages,
  input,
  setInput,
  onSend,
  sending,
  bottomRef,
}: {
  onClose: () => void;
  messages: Message[];
  input: string;
  setInput: (v: string) => void;
  onSend: () => void;
  sending: boolean;
  bottomRef: React.RefObject<HTMLDivElement | null>;
}) {
  return (
    <div className="fixed bottom-24 right-4 sm:right-6 z-[60] flex w-[min(100vw-2rem,360px)] flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-2xl">
      <div className="flex items-center justify-between bg-[#304E84] px-4 py-3 text-white">
        <span className="font-semibold text-sm">館内案内チャット</span>
        <button
          type="button"
          onClick={onClose}
          className="text-xl leading-none hover:opacity-80"
          aria-label="閉じる"
        >
          ×
        </button>
      </div>
      <div className="flex-1 max-h-72 overflow-y-auto p-3 space-y-2 bg-gray-50">
        {messages.length === 0 && (
          <p className="text-xs text-gray-500 text-center py-4">
            ご質問を入力してください
          </p>
        )}
        {messages.map((m, i) => (
          <div
            key={i}
            className={`text-sm rounded-lg px-3 py-2 max-w-[90%] ${
              m.role === "user"
                ? "ml-auto bg-[#304E84] text-white"
                : "mr-auto bg-white border border-gray-200 text-gray-800"
            }`}
          >
            {m.content}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
      <div className="flex gap-2 border-t border-gray-200 p-3">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && onSend()}
          placeholder="メッセージを入力..."
          className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-[#304E84]"
        />
        <button
          type="button"
          onClick={onSend}
          disabled={sending}
          className="rounded-lg bg-[#304E84] px-4 py-2 text-sm font-medium text-white hover:bg-[#243a63] disabled:opacity-50"
        >
          送信
        </button>
      </div>
    </div>
  );
}
