import React from 'react'
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import ChatIcon from '@mui/icons-material/Chat';
import { OpenAI } from '@lobehub/icons';
import ViewSidebarOutlinedIcon from '@mui/icons-material/ViewSidebarOutlined';
import '../css/SideBar.css'
import RecentChats from './RecentChats';

function SideBar() {

    return (
        <>
            <div className='sidebar'>
                <div className='sidebar-header'>
                    <IconButton color="inherit">
                        <OpenAI size={22} />
                    </IconButton>
                    <IconButton color="inherit">
                        <ViewSidebarOutlinedIcon size={24}/>
                    </IconButton>
                </div>
                <div className='sidebar-body'>
                    <div className="new-chat-button-container">
                        <ChatIcon size={20} />
                        <button className='new-chat-button'>New Chat</button>
                    </div>
                    <RecentChats />
                    </div>
            </div>
        </>
    )
}

export default SideBar