import ConversationItem from "./ConversationItem";

export interface Conversation { 
  name: string;
  messages: string;
  time: string;
  active: boolean;
  avatar: string;
  unread: number;
}

const ConversationList = () => {
  const conversations: Conversation[] = [
    {
      name: "Alex Johnson",
      messages: "That sounds awesome! I've been...",
      time: "10:33 AM",
      active: true,
      avatar: "👋",
      unread: 2,
    },
    {
      name: "Sarah Miller",
      messages: "See you tomorrow!",
      time: "Yesterday",
      active: false,
      avatar: "🌟",
      unread: 0,
    },
    {
      name: "Dev Team",
      messages: "Meeting at 3pm",
      time: "Monday",
      active: false,
      avatar: "💼",
      unread: 0,
    },
    {
      name: "Mom",
      messages: "Love you! ❤️",
      time: "Sunday",
      active: false,
      avatar: "❤️",
      unread: 1,
    },
  ];

  return <div  className="flex-1 overflow-y-auto">{conversations.map((conv, index) => (
    <ConversationItem key={index} conversation={conv}/>
  ))}</div>;
};

export default ConversationList;
