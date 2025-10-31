import ConversationList from "./ConversationList";
import SearchBar from "./SearchBar";
import SidebarHeader from "./SidebarHeader";

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

const Sidebar = ({ isOpen, onClose}:SidebarProps) => {
  return (
   <>
    {isOpen && (
        <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden" 
            onClick={onClose}  
        />
    )}
    <div className={`
        fixed lg:relative inset-y-0 z-50 w-80 bg-white border-r border-gray-200 flex flex-col transform transition-transform duraration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
            `}>
                <SidebarHeader />
                <SearchBar />
                <ConversationList />
            </div>
   </>
  )
}

export default Sidebar