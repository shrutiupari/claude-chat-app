'use client';

import { Message } from '@/lib/useChat';

function formatTime(date: Date) {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export function ChatMessage({ message }: { message: Message }) {
  const isUser = message.role === 'user';

  return (
    <div
      className={`message-enter flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
      style={{ marginBottom: '16px' }}
    >
      {/* Avatar */}
      <div
        style={{
          width: 32, height: 32, borderRadius: '50%', flexShrink: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 14, fontWeight: 600,
          background: isUser
            ? 'linear-gradient(135deg, #7c6af7, #a78bfa)'
            : 'linear-gradient(135deg, #1f1f27, #2a2a35)',
          border: isUser ? 'none' : '1px solid var(--border)',
          color: isUser ? '#fff' : 'var(--text-muted)',
        }}
      >
        {isUser ? 'U' : '✦'}
      </div>

      {/* Bubble */}
      <div style={{ maxWidth: '75%', display: 'flex', flexDirection: 'column', gap: 4 }}>
        <div
          style={{
            padding: '10px 14px',
            borderRadius: isUser ? '16px 4px 16px 16px' : '4px 16px 16px 16px',
            background: isUser ? 'linear-gradient(135deg, #7c6af7, #6357d4)' : 'var(--surface)',
            border: isUser ? 'none' : '1px solid var(--border)',
            color: isUser ? '#fff' : 'var(--text)',
            fontSize: 14,
            lineHeight: 1.6,
            whiteSpace: 'pre-wrap',
            wordBreak: 'break-word',
          }}
        >
          {message.content || (
            <span style={{ display: 'flex', gap: 4, alignItems: 'center', padding: '2px 0' }}>
              <span className="typing-dot" />
              <span className="typing-dot" />
              <span className="typing-dot" />
            </span>
          )}
        </div>
        <span style={{ fontSize: 11, color: 'var(--text-muted)', paddingLeft: 4 }}>
          {formatTime(message.createdAt)}
        </span>
      </div>
    </div>
  );
}
