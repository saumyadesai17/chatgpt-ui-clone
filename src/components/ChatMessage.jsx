import '../css/ChatMessage.css'

function ChatMessage({ message }) {
    const isUser = message.role === 'user'

    return (
        <div className={`message-row ${isUser ? 'user-row' : 'ai-row'}`}>
            <div className={`message-bubble ${isUser ? 'user-bubble' : 'ai-bubble'}`}>
                {message.text}
            </div>
        </div>
    )
}

export default ChatMessage
