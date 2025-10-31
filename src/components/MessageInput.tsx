import { Paperclip, Send, Smile } from "lucide-react";

interface MessageInputProps {
  value: string 
  onChange: (value: string) => void;
  onSend: () => void;
}

const MessageInput: React.FC<MessageInputProps> = ({ value, onChange, onSend }) => {
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onSend();
    }
  };

  return (
    <div className="bg-white border-t border-gray-200 p-4">
      <div className="flex items-end space-x-2">
        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors mb-1">
          <Paperclip size={20} className="text-gray-600" />
        </button>
        <div className="flex-1 bg-gray-100 rounded-2xl px-4 py-2 flex items-center">
          <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type a message..."
            className="flex-1 bg-transparent outline-none resize-none text-sm text-gray-800 max-h-32"
            rows={1}
          />
          <button className="p-1 hover:bg-gray-200 rounded-full transition-colors ml-2">
            <Smile size={20} className="text-gray-600" />
          </button>
        </div>
        <button
          onClick={onSend}
          className="p-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-full hover:from-purple-600 hover:to-blue-600 transition-all shadow-lg hover:shadow-xl mb-1"
        >
          <Send size={20} />
        </button>
      </div>
    </div>
  );
};

export default MessageInput