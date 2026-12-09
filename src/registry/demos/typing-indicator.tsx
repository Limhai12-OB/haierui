"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { TypingIndicator } from "@/registry/ui/typing-indicator";

const replies = ["Hey! Did you see the new components?", "The typing dots are my favorite 😄", "Shipping them today."];

const avatar = (
  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-gradient-to-br from-orange-400 to-pink-500 text-[10px] font-semibold text-white">
    AS
  </span>
);

export default function TypingIndicatorDemo() {
  const [messages, setMessages] = useState<string[]>([]);
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const full = messages.length >= replies.length;
    const id = setTimeout(
      () => {
        if (typing) {
          setMessages((m) => [...m, replies[m.length]]);
          setTyping(false);
        } else {
          if (full) setMessages([]);
          setTyping(true);
        }
      },
      typing ? 1800 : full ? 2500 : 700,
    );
    return () => clearTimeout(id);
  }, [typing, messages.length]);

  return (
    <div className="flex h-64 w-full max-w-sm flex-col justify-end gap-2 rounded-2xl border border-zinc-200 bg-white p-4 dark:border-white/10 dark:bg-zinc-950">
      <AnimatePresence initial={false}>
        {messages.map((m) => (
          <motion.div
            key={m}
            layout
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex items-end gap-2"
          >
            {avatar}
            <p className="rounded-2xl rounded-bl-md bg-zinc-100 px-3.5 py-2 text-sm text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200">{m}</p>
          </motion.div>
        ))}
      </AnimatePresence>
      <TypingIndicator typing={typing} avatar={avatar} label="Ana is typing" />
    </div>
  );
}
