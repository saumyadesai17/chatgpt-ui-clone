import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import IosShareIcon from '@mui/icons-material/IosShare'
import MoreHorizIcon from '@mui/icons-material/MoreHoriz'
import { UserRoundPlus } from 'lucide-react';
import { MessageCircleDashed } from 'lucide-react';
import '../css/ChatHeader.css'

function ChatHeader({ hasMessages }) {
    return (
        <div className="chat-header">
            <div className="chat-header-left">
                <span className="model-name">ChatGPT</span>
                <span className="model-version">5.2</span>
                <KeyboardArrowDownIcon fontSize="small" className="model-arrow" />
            </div>

            {hasMessages ? (
                <div className="chat-header-right">
                    <button className="header-action-btn">
                        <IosShareIcon sx={{ fontSize: 18 }} />
                        <span>Share</span>
                    </button>
                    <button className="header-icon-btn">
                        <MoreHorizIcon fontSize="small" />
                    </button>
                </div>
            ) : (
                <div className="chat-header-right no-gap">
                    <button className="header-empty-btn">
                        <UserRoundPlus size={18} />
                    </button>
                    <button className="header-empty-btn">
                        <MessageCircleDashed size={18} />
                    </button>
                </div>
            )}
        </div>
    )
}

export default ChatHeader
