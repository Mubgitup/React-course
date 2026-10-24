import { useRef,useEffect } from 'react'
import {ChatMessage} from './ChatMessage'
import './ChatMessage'
function ChatMessages({ chatMessages }) {
  const chatMessagesRef=useRef(null);
  useEffect(()=>{
    const containerElem=chatMessagesRef.current;
    if(containerElem){
      containerElem.scrollTop=containerElem.scrollHeight;
    }
  },[chatMessages])
  return (
    <div ref={chatMessagesRef} className="chat-messages-continer">
      {chatMessages.map((chatMessage) => {
        return (
          <ChatMessage
            message={chatMessage.message}
            sender={chatMessage.sender}
            key={chatMessage.id}
            
          />
        );
      })}
    </div>
  );
}
export default ChatMessages;