import React, { useState } from 'react'
import AddIcon from '@mui/icons-material/Add';
import MicNoneIcon from '@mui/icons-material/MicNone';
import GraphicEqIcon from '@mui/icons-material/GraphicEq';
import IosShareIcon from '@mui/icons-material/IosShare';
import '../css/MainChat.css'

function MainChat() {
    const [messages, setMessages] = useState([])
    const [input, setInput] = useState('')


  return (
    <>
        <div className='main-chat'>
            { messages.length === 0 ? (
                <h2>Where should we begin?</h2>
            ) : (
                <h1>messages will come here</h1>
            )}
        </div>
    </>
  )
}

export default MainChat