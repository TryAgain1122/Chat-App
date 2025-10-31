import type { MessageBubbleProps } from "../types"

const MessageBubble = ({ message }: MessageBubbleProps) => {
  return (
    <div className={`flex ${message.sender === 'user' ? 'jutify-end' : 'justify-start'}`}>
      <div className={`flex items-end space-x-2 max-w-end ${message.sender == 'user' ? 'flex-row-reverse space-x-reverse' : ''} `}>
        {message.avatar}
      </div>
      <div>
        <div className={`px-4 py-2 rounded-2xl ${
          message.sender === 'user'
          ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white'
          : 'bg-white border border-gray-200 text-gray-800'
        } shadow-sm`}>
          <p className="text-sm">{message.text}</p>
        </div>
        <p className={`text-xs text-gray-500 mt-1 ${
          message.sender === 'user' 
          ? 'text-right' 
          : 'text-left'}`}>
            {message.timestamp}
            </p>
      </div>
    </div>
  )
}

export default MessageBubble