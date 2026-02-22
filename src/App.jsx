import { useState, useEffect } from 'react'
import './App.css'
import SideBar from './components/SideBar'
import MainChat from './components/MainChat'

function App() {
  const [chats, setChats] = useState(() => {
    const saved = localStorage.getItem('chats')
    return saved ? JSON.parse(saved) : []
  })
  const [currentChatId, setCurrentChatId] = useState(null)
  const [messages, setMessages] = useState([])

  useEffect(() => {
    localStorage.setItem('chats', JSON.stringify(chats))
  }, [chats])

  const saveMessages = (newMessages) => {
    setMessages(newMessages)
    if (currentChatId === null) {
      const newId = Date.now()
      const newChat = {
        id: newId,
        title: newMessages[0].text.slice(0, 30),
        messages: newMessages
      }
      setChats(prev => [newChat, ...prev])
      setCurrentChatId(newId)
    } else {
      setChats(prev => prev.map(c =>
        c.id === currentChatId ? { ...c, messages: newMessages } : c
      ))
    }
  }

  const handleNewChat = () => {
    setMessages([])
    setCurrentChatId(null)
  }

  const handleSelectChat = (chat) => {
    setMessages(chat.messages)
    setCurrentChatId(chat.id)
  }

  return (
    <div className="main-container">
      <SideBar chats={chats} currentChatId={currentChatId} onNewChat={handleNewChat} onSelectChat={handleSelectChat} />
      <MainChat messages={messages} onMessagesUpdate={saveMessages} />
    </div>
  )
}

export default App
