import { useState } from "react";
import Sidebar from "./components/Sidebar";
import ChatArea from "./components/ChatArea";
import type { Message } from "./types";
function App() {
    const [inputValue, setInputValue] = useState('');
  const [messages , setMessages] = useState<Message[]>([
     {
      id: 1,
      text: "Hey! How are you doing?",
      sender: 'other',
      timestamp: '10:30 AM',
      avatar: '👋'
    },
    {
      id: 2,
      text: "I'm doing great! Just working on some projects. How about you?",
      sender: 'user',
      timestamp: '10:32 AM',
      avatar: '😊'
    },
    {
      id: 3,
      text: "That sounds awesome! I've been learning React and TypeScript lately. It's been quite the journey!",
      sender: 'other',
      timestamp: '10:33 AM',
      avatar: '👋'
    },
    {
      id: 4,
      text: "Nice! Those are great skills to have. Keep it up! 🚀",
      sender: 'user',
      timestamp: '10:35 AM',
      avatar: '😊'
    }
  ]);

    const handleSend = () => {
    if (inputValue.trim()) {
      const newMessage: Message = {
        id: messages.length + 1,
        text: inputValue,
        sender: 'user',
        timestamp: new Date().toLocaleTimeString('en-US', { 
          hour: 'numeric', 
          minute: '2-digit' 
        }),
        avatar: '😊'
      };
      setMessages([...messages, newMessage]);
      setInputValue('');
      
      // Simulate a response
      setTimeout(() => {
        const responseMessage: Message = {
          id: messages.length + 2,
          text: "That's interesting! Tell me more about that.",
          sender: 'other',
          timestamp: new Date().toLocaleTimeString('en-US', { 
            hour: 'numeric', 
            minute: '2-digit' 
          }),
          avatar: '👋'
        };
        setMessages(prev => [...prev, responseMessage]);
      }, 1000);
    }
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      <Sidebar />
      <ChatArea 
        messages={messages}
        inputValue={inputValue}
        onInputChange={setInputValue}
        onSend={handleSend}
      />

    </div>
  );
}

export default App;
