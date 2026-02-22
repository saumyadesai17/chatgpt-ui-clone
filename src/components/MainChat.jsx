import { useState, useEffect } from 'react'
import ChatHeader from './ChatHeader'
import ChatInput from './ChatInput'
import ChatMessage from './ChatMessage'
import '../css/MainChat.css'

const staticResponses = [
    "Hey! 👋 What can I help you with today?",
    "That's a great question! It really depends on the context, but generally you'd want to approach it step by step.",
    "Sure thing! I can definitely help with that. Let me break it down in a simple way.",
    "Doing good, thanks for asking! 😊 Ready to help with anything — coding, concepts, planning, you name it.",
    "Interesting! I'd say start small and iterate. Don't overcomplicate things early on.",
]

function MainChat({ messages, onMessagesUpdate }) {
    const [input, setInput] = useState('')

    useEffect(() => {
        document.getElementById('scroll-anchor')?.scrollIntoView({ behavior: 'smooth' })
    }, [messages])

    const handleSend = () => {
        if (!input.trim()) return

        const nextIndex = (messages.length / 2) % staticResponses.length

        const userMessage = { id: messages.length, role: 'user', text: input }
        const aiMessage = { id: messages.length + 1, role: 'ai', text: staticResponses[nextIndex] }

        onMessagesUpdate([...messages, userMessage, aiMessage])
        setInput('')
    }

    return (
        <div className='main-chat'>
            <ChatHeader hasMessages={messages.length > 0} />

            {messages.length === 0 ? (
                <div className="welcome-screen">
                    <h2 className="welcome-text">Where should we begin?</h2>
                    <ChatInput input={input} setInput={setInput} onSend={handleSend} />
                </div>
            ) : (
                <>
                    <div className="messages-area">
                        {messages.map(msg => (
                            <ChatMessage key={msg.id} message={msg} />
                        ))}
                        <div id="scroll-anchor" />
                    </div>
                    <ChatInput input={input} setInput={setInput} onSend={handleSend} />
                </>
            )}
        </div>
    )
}

export default MainChat