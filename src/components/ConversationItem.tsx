import React from "react";

export interface Conversation {
  name: string;
  messages: string;
  time: string;
  active: boolean;
  avatar: string;
  unread: number;
}

interface ConversationItemProps {
  conversation: Conversation;
}

const ConversationItem: React.FC<ConversationItemProps> = ({ conversation }) => {
  return (
    <div
      className={`p-4 flex items-center space-x-3 cursor-pointer transition-colors ${
        conversation.active
          ? "bg-purple-50 border-l-4 border-purple-500"
          : "hover:bg-gray-50"
      }`}
    >
      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-400 to-blue-400 flex items-center justify-center text-2xl flex-shrink-0">
        {conversation.avatar}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-gray-800 truncate">
            {conversation.name}
          </h3>
          <span className="text-xs text-gray-500">{conversation.time}</span>
        </div>
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-600 truncate">
            {conversation.messages}
          </p>
          {conversation.unread > 0 && (
            <span className="bg-purple-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {conversation.unread}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ConversationItem;
