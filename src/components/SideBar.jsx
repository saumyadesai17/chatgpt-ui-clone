import React from 'react'
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import { SquarePen } from 'lucide-react';
import { OpenAI } from '@lobehub/icons';
// import ViewSidebarOutlinedIcon from '@mui/icons-material/ViewSidebarOutlined';
import { PanelLeft } from 'lucide-react';
import '../css/SideBar.css'
import RecentChats from './RecentChats';

function SideBar({ chats, currentChatId, onNewChat, onSelectChat }) {

    return (
        <>
            <div className='sidebar'>
                <div className='sidebar-header'>
                    <IconButton color="inherit">
                        <OpenAI size={22} />
                    </IconButton>
                    <IconButton color="inherit">
                        <PanelLeft size={22} className="sidebar-toggle-icon" />
                    </IconButton>
                </div>
                <div className='sidebar-body'>
                    <div className="new-chat-button-container" onClick={onNewChat} style={{ cursor: 'pointer' }}>
                        <SquarePen size={16} />
                        <button className='new-chat-button'>New Chat</button>
                    </div>
                    <RecentChats chats={chats} currentChatId={currentChatId} onSelectChat={onSelectChat} />
                </div>
            </div>
        </>
    )
}

export default SideBar