import { useState } from 'react'
import {chatbot} from 'supersimpledev'
import {ChatInput} from './componets/ChatInput'
import ChatMessages from './componets/ChatMessages'
import './App.css'     
function App() {
      const [chatMessages, setChatMessages] = useState([
        {
          message: 'Hello chatbot',
          sender: 'user',
          id: '1d01'

        },
        {
          message: 'hello how are you, how can I help you?',
          sender: 'robot',
          id: '1d02'
        },
        {
          message: 'what time is it',
          sender: 'user',
          id: '1d03'
        },
        {
          message: new Date().toLocaleTimeString(),
          sender: 'robot',
           id: '1d04'
        }
      ]);

      const [inputText, setInputText] =useState('');

      function sendMessage() {
        if (!inputText.trim()) return;
        const newChatMessage= [
          ...chatMessages,
          {
            message: inputText,
            sender: 'user',
            id: crypto.randomUUID()
          }
        ];
        setChatMessages(newChatMessage);

        const response=chatbot.getResponse(inputText);
        setChatMessages([
          ...newChatMessage,
          {
            message: response,
            sender: 'robot',
            id: crypto.randomUUID()
          }
        ]);
        setInputText('');
      }
        
      return (
        <div className="app-container" >
          <ChatMessages chatMessages={chatMessages} />
            <ChatInput
            inputText={inputText}
            setInputText={setInputText}
            sendMessage={sendMessage}
          />
        </div>
      );
    }

export default App
