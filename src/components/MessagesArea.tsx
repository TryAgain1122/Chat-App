import { use, useEffect, useRef } from "react"
import type { Message } from "../types"
import MessageBubble from "./MessageBubble";

const MessagesArea: React.FC<{messages: Message[]}> = ({ messages}) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }
   
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((message) => (
            <MessageBubble key={message.id} message={message}/>
        ))}
        <div ref={messagesEndRef}/>
    </div>
  )
}

export default MessagesArea