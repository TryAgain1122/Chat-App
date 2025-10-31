import type { ChatHeaderProps } from "../types"
import { MoreHorizontal } from "lucide-react";

const ChatHeader = ({ name, avatar, status }:ChatHeaderProps) => {
  return (
    <div className="bg-white border-b border-gray-200 p-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 flex items-center justify-center">
                {avatar}
            </div>
            <div className="">
                <h2 className="font-semibold text-gray-800">{name}</h2>
                <p className="text-sm text-green-500">{status}</p>
            </div>
        </div>
        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <MoreHorizontal size={20} className='text-gray-600'/>
        </button>
    </div>
  )
}

export default ChatHeader