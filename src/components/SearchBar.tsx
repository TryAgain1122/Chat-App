import { Search } from "lucide-react"
const SearchBar = () => {
  return (
    <div className="p-4">
        <div className="relative">
            <Search size={16} className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"/>
            <input 
                type="text"
                placeholder="Search conversations..."
                className="w-full pl-10 pr-4 py-2  bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
        </div>
    </div>
  )
}

export default SearchBar