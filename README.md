# 🤖 Claude Chat App — Next.js Starter

A clean, production-ready chat app built with **Next.js 14**, **TypeScript**, and the **Anthropic Claude API** with real-time streaming.

---

## 🚀 Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Add your API key
Edit `.env.local`:
```
ANTHROPIC_API_KEY=your_api_key_here
```
Get your key at: https://console.anthropic.com/

### 3. Run the dev server
```bash
npm run dev
```
Open http://localhost:3000

---

## 📁 Project Structure

```
claude-chat-app/
├── app/
│   ├── api/chat/route.ts   ← Claude API + streaming endpoint
│   ├── layout.tsx           ← Root layout
│   ├── page.tsx             ← Main chat UI
│   └── globals.css          ← Global styles
├── components/
│   └── ChatMessage.tsx      ← Message bubble component
├── lib/
│   └── useChat.ts           ← Custom hook for chat state & streaming
├── .env.local               ← Your API key (never commit this!)
└── package.json
```

---

## ✨ Features

- ✅ Real-time **streaming** responses from Claude
- ✅ 4 selectable **AI modes** (General, Coder, Tutor, Creative)
- ✅ Custom `useChat` hook — reusable anywhere
- ✅ Auto-scroll to latest message
- ✅ Typing indicator while streaming
- ✅ `Enter` to send, `Shift+Enter` for newline
- ✅ Clean dark UI with animated messages

---

## 🔧 Customization Tips

### Change the model
In `app/api/chat/route.ts`:
```ts
model: 'claude-opus-4-20250514',  // More powerful
model: 'claude-haiku-4-5-20251001', // Faster & cheaper
```

### Add a new AI mode
In `app/page.tsx`, add to `SYSTEM_PROMPTS`:
```ts
analyst: 'You are a data analyst. Provide clear, structured analysis with bullet points.',
```

### Adjust max tokens
```ts
max_tokens: 2048,  // Allow longer responses
```

---

## 📦 Key Dependencies

| Package | Purpose |
|---|---|
| `next` | React framework with API routes |
| `@anthropic-ai/sdk` | Official Claude API client |
| `typescript` | Type safety |
| `tailwindcss` | Utility CSS |

---

## 🔗 Resources

- [Anthropic Docs](https://docs.anthropic.com)
- [Claude API Reference](https://docs.anthropic.com/en/api)
- [Prompt Engineering Guide](https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview)
- [Next.js Docs](https://nextjs.org/docs)
