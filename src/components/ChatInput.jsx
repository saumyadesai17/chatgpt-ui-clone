import AddIcon from '@mui/icons-material/Add'
import MicNoneIcon from '@mui/icons-material/MicNone'
import GraphicEqIcon from '@mui/icons-material/GraphicEq'
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import '../css/ChatInput.css'

function ChatInput({ input, setInput, onSend }) {

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            onSend()
        }
    }

    const handleChange = (e) => {
        setInput(e.target.value)
        e.target.style.height = 'auto'
        e.target.style.height = e.target.scrollHeight + 'px'
    }

    return (
        <div className="chat-input-wrapper">
            <div className="chat-input-box">
                <button className="input-icon-btn">
                    <AddIcon sx={{ fontSize: 24 }} />
                </button>

                <textarea
                    className="chat-textarea"
                    placeholder="Ask anything"
                    value={input}
                    onChange={handleChange}
                    onKeyDown={handleKeyDown}
                    rows={1}
                />

                <button className="input-icon-btn">
                    <MicNoneIcon sx={{ fontSize: 25 }} />
                </button>

                {input.length > 0 ? (
                    <button className="input-send-btn" onClick={onSend}>
                        <ArrowUpwardIcon sx={{ fontSize: 20 }} />
                    </button>
                ) : (
                    <button className="input-send-btn">
                        <GraphicEqIcon sx={{ fontSize: 24 }} className="input-eq-icon" />
                    </button>
                )}
            </div>
        </div>
    )
}

export default ChatInput
