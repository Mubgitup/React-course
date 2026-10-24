import './ChatInput'
export function ChatInput({ inputText, setInputText, sendMessage }) {
    function saveInputText(event) {
    setInputText(event.target.value);

    }

    return (
    <div className="chat-input-container">
        <input
            className="chat-input"
            type="text"
            size="30"
            onChange={saveInputText}
            value={inputText}
            placeholder="Send a message to chatbot"
        />
        <button className="chat-send-button" onClick={sendMessage}>
          Send
        </button>
    </div>
    );
}