'use client';

import { useEffect, useRef, useState } from 'react';
import { useChat } from '@/lib/useChat';
import { ChatMessage } from '@/components/ChatMessage';

const SYSTEM_PROMPTS: Record<string, string> = {
  default: 'You are a helpful, friendly AI assistant.',
  coder: 'You are an expert software engineer. Provide concise, accurate code with brief explanations. Use TypeScript by default.',
  tutor: 'You are a patient AI tutor. Break down complex topics into simple, digestible explanations with examples.',
  creative: 'You are a creative writing assistant. Be imaginative, vivid, and inspiring in your responses.',
};

export default function Home() {
  const [activeMode, setActiveMode] = useState<keyof typeof SYSTEM_PROMPTS>('default');
  const { messages, input, setInput, sendMessage, isLoading, clearMessages } = useChat(SYSTEM_PROMPTS[activeMode]);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const modes = [
    { key: 'default', label: '✦ General', },
    { key: 'coder',   label: '⌨ Coder',  },
    { key: 'tutor',   label: '📖 Tutor',  },
    { key: 'creative',label: '✏ Creative',},
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100dvh' }}>

      {/* Header */}
      <header style={{
        padding: '16px 24px',
        borderBottom: '1px solid var(--border)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: 'var(--surface)',
        flexShrink: 0,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 8,
            background: 'linear-gradient(135deg, #7c6af7, #a78bfa)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 16,
          }}>✦</div>
          <div>
            <h1 style={{ fontSize: 16, fontWeight: 600 }}>Claude Chat</h1>
            <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 1 }}>
              Powered by claude-sonnet-4
            </p>
          </div>
        </div>

        {/* Mode selector */}
        <div style={{ display: 'flex', gap: 6 }}>
          {modes.map(m => (
            <button
              key={m.key}
              onClick={() => { setActiveMode(m.key); clearMessages(); }}
              style={{
                padding: '5px 12px', borderRadius: 20, fontSize: 12, fontWeight: 500,
                cursor: 'pointer', transition: 'all 0.15s',
                background: activeMode === m.key ? 'var(--accent)' : 'var(--surface2)',
                border: `1px solid ${activeMode === m.key ? 'var(--accent)' : 'var(--border)'}`,
                color: activeMode === m.key ? '#fff' : 'var(--text-muted)',
              }}
            >
              {m.label}
            </button>
          ))}
        </div>
      </header>

      {/* Messages */}
      <main style={{
        flex: 1, overflowY: 'auto',
        padding: '24px',
        display: 'flex', flexDirection: 'column',
      }}>
        {messages.length === 0 && (
          <div style={{
            flex: 1, display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center', gap: 12,
            color: 'var(--text-muted)',
          }}>
            <div style={{
              width: 56, height: 56, borderRadius: 16,
              background: 'var(--accent-glow)',
              border: '1px solid var(--accent)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 24,
            }}>✦</div>
            <p style={{ fontSize: 15, fontWeight: 500, color: 'var(--text)' }}>
              How can I help you today?
            </p>
            <p style={{ fontSize: 13 }}>
              Mode: <span style={{ color: 'var(--accent)' }}>{activeMode}</span>
            </p>
          </div>
        )}

        {messages.map(msg => (
          <ChatMessage key={msg.id} message={msg} />
        ))}
        <div ref={bottomRef} />
      </main>

      {/* Input */}
      <footer style={{
        padding: '16px 24px', borderTop: '1px solid var(--border)',
        background: 'var(--surface)', flexShrink: 0,
      }}>
        <div style={{
          display: 'flex', gap: 10, alignItems: 'flex-end',
          background: 'var(--surface2)',
          border: '1px solid var(--border)',
          borderRadius: 16, padding: '10px 14px',
          transition: 'border-color 0.2s',
        }}
          onFocus={() => {}} // handled by CSS focus-within if needed
        >
          <textarea
            ref={inputRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Message Claude... (Enter to send, Shift+Enter for newline)"
            disabled={isLoading}
            rows={1}
            style={{
              flex: 1, background: 'transparent', border: 'none', outline: 'none',
              color: 'var(--text)', fontSize: 14, lineHeight: 1.6, resize: 'none',
              fontFamily: 'DM Sans, sans-serif', maxHeight: 160, overflowY: 'auto',
            }}
            onInput={e => {
              const t = e.currentTarget;
              t.style.height = 'auto';
              t.style.height = Math.min(t.scrollHeight, 160) + 'px';
            }}
          />
          <button
            onClick={() => sendMessage(input)}
            disabled={!input.trim() || isLoading}
            style={{
              width: 34, height: 34, borderRadius: 10, border: 'none',
              background: !input.trim() || isLoading ? 'var(--border)' : 'var(--accent)',
              color: '#fff', cursor: !input.trim() || isLoading ? 'not-allowed' : 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 16, flexShrink: 0, transition: 'background 0.15s',
            }}
          >
            ↑
          </button>
        </div>
        <p style={{ fontSize: 11, color: 'var(--text-muted)', textAlign: 'center', marginTop: 8 }}>
          Claude can make mistakes. Verify important information.
        </p>
      </footer>
    </div>
  );
}
