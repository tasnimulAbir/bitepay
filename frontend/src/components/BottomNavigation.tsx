import { Home, Users, Search, Menu } from 'lucide-react';

export default function BottomNavigation() {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-black py-4 z-50 shadow-2xl">
      <div className="flex justify-around items-center">
        <button className="p-2 hover:scale-110 transition-transform duration-200">
          <Home className="w-6 h-6 text-white icon-hover" />
        </button>
        
        <button className="p-2 hover:scale-110 transition-transform duration-200">
          <Users className="w-6 h-6 text-gray-400 icon-hover" />
        </button>
        
        {/* Central Proxa Button - positioned to not overlap icons */}
        <div className="absolute left-1/2 transform -translate-x-1/2 -top-4">
          <button className="w-16 h-16 bg-gradient-to-r from-blue-600 via-blue-500 to-purple-700 rounded-full flex items-center justify-center shadow-xl hover:from-blue-700 hover:via-blue-600 hover:to-purple-800 transition-all duration-200 transform hover:scale-110 active:scale-95 hover:shadow-blue-500/50">
            <span className="text-white font-bold text-2xl">P</span>
          </button>
        </div>
        
        <button className="p-2 hover:scale-110 transition-transform duration-200">
          <Search className="w-6 h-6 text-gray-400 icon-hover" />
        </button>
        
        <button className="p-2 hover:scale-110 transition-transform duration-200">
          <Menu className="w-6 h-6 text-gray-400 icon-hover" />
        </button>
      </div>
    </div>
  );
}
