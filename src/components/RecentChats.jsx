import { useState } from 'react'
import '../css/RecentChats.css'

function RecentChats() {
    const [recentChats, setRecentChats] = useState([])

    //write dummy chats
    const getDummyChats = [
        { id: 1, name: 'Chat 1' },
        { id: 2, name: 'Chat 2' },
        { id: 3, name: 'Chat 3' },
    ]

    return (
        <>
            <div className="your-chats-text">Your chats</div>
            {/* display recent chats as button */}
            {getDummyChats.map(chat => (
                <button className='recent-chats' key={chat.id}>{chat.name}</button>
            ))}
        </>
    )
}

export default RecentChats