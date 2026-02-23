# ChatGPT UI Clone

A static UI clone of ChatGPT built with React. No API calls — just the frontend layout and interactions.

## Screenshots

#### 1. Welcome screen (before first message)

![Welcome Screen](public/screenshot-welcome.png)

#### 2. Chat screen (after sending a message)

![Chat Screen](public/screenshot-chat.png)

## How to Run

```bash
git clone https://github.com/saumyadesai17/chatgpt-ui-clone.git
```

```
npm install
```

```
npm run dev
```

Then open `http://localhost:5173` in your browser.

## What's implemented

- Sidebar with top 5 recent chats
- Welcome screen with centered input
- Input moves to bottom after first message is sent
- Static AI responses cycle through on each message
- ChatGPT 5.2 header with Share button (appears after first message)
- Component-based structure — each piece is its own file
