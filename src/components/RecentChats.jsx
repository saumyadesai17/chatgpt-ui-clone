import { ChevronDown } from 'lucide-react';
import '../css/RecentChats.css'

function RecentChats({ chats, currentChatId, onSelectChat }) {
    return (
        <div className="recent-chats-section">
            <div className="your-chats-text">
                <p>Your chats</p>
                <ChevronDown className="arrow-down-icon" size={16} />
            </div>
            {chats.map(chat => (
                <button
                    className={`recent-chat-item ${chat.id === currentChatId ? 'active' : ''}`}
                    key={chat.id}
                    onClick={() => onSelectChat(chat)}
                >
                    {chat.title}
                </button>
            ))}
        </div>
    )
}

export default RecentChats