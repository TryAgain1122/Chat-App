export interface Message {
  id: number;
  text: string;
  sender: string;
  timestamp: string;
  avatar: string
}




export interface MessageBubbleProps {
  message: Message;
} 

export interface ChatHeaderProps {
  name: string;
  avatar: string;
  status: string;
}
