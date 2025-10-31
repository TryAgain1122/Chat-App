import type { Message } from "../types"
import ChatHeader from "./ChatHeader";
import MessageInput from "./MessageInput";
import MessagesArea from "./MessagesArea";


const ChatArea: React.FC<{ messages: Message[]; inputValue: string; onInputChange: (value: string) => void; onSend: () => void }> = ({
  messages,
  inputValue,
  onInputChange,
  onSend
}) => (
  <div className="flex-1 flex flex-col">
    <ChatHeader name="Alex Johnson" avatar="👋" status="Online" />
    <MessagesArea messages={messages} />
    <MessageInput value={inputValue} onChange={onInputChange} onSend={onSend} />
  </div>
);

export default ChatArea