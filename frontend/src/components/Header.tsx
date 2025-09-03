import { Settings } from 'lucide-react';

export default function Header() {
  return (
    <div className="flex justify-between items-center mb-6">
      <h1 className="text-3xl font-bold text-white">Proxa</h1>
      <button className="p-2 rounded-full hover:bg-gray-800 transition-colors">
        <Settings className="w-6 h-6 text-white" />
      </button>
    </div>
  );
}
