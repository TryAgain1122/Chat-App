import { Menu } from 'lucide-react'
const SidebarHeader = () => {
  return (
    <div className="p-4 border border-gray-200 flex items-center justify-between">
        <h1 className="text-xl font-bold text-gray-800">Messages</h1>
        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <Menu size={20} className='text-gray-600'/>
        </button>
    </div>
  )
}

export default SidebarHeader