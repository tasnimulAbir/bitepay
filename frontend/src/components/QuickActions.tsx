import { Card, CardContent } from "@/components/ui/card";
import { DollarSign } from 'lucide-react';

export default function QuickActions() {
  return (
    <div className="mb-6">
      <Card className="bg-[#101020] border-0 rounded-2xl shadow-lg p-4 mb-4 card-hover">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-600 via-blue-500 to-purple-700 rounded-xl flex items-center justify-center">
            <DollarSign className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-lg font-semibold text-white">Quick Actions</h2>
        </div>
      </Card>
      
      <div className="grid grid-cols-2 gap-4">
        <Card className="bg-[#101020] border-0 rounded-2xl card-hover">
          <CardContent className="p-4">
            <h3 className="text-sm font-semibold text-white mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col items-center p-3 bg-[#1a1a2e] rounded-xl hover:bg-[#252545] transition-all duration-200 cursor-pointer group border border-gray-800/30">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 via-blue-500 to-purple-700 rounded-full flex items-center justify-center mb-2 group-hover:from-blue-700 group-hover:via-blue-600 group-hover:to-purple-800 transition-all duration-200">
                  <img src="/send.svg" alt="Send" className="w-4 h-4" />
                </div>
                <span className="text-xs text-white text-center group-hover:text-blue-200 transition-colors">Send Money</span>
              </div>
              <div className="flex flex-col items-center p-3 bg-[#1a1a2e] rounded-xl hover:bg-[#252545] transition-all duration-200 cursor-pointer group border border-gray-800/30">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 via-blue-500 to-purple-700 rounded-full flex items-center justify-center mb-2 group-hover:from-blue-700 group-hover:via-blue-600 group-hover:to-purple-800 transition-all duration-200">
                  <img src="/request.svg" alt="Request" className="w-4 h-4" />
                </div>
                <span className="text-xs text-white text-center group-hover:text-blue-200 transition-colors">Request Money</span>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-[#101020] border-0 rounded-2xl card-hover">
          <CardContent className="p-4">
            <h3 className="text-sm font-semibold text-white mb-4">Recent Activity</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col items-center p-3 bg-[#1a1a2e] rounded-xl hover:bg-[#252545] transition-all duration-200 cursor-pointer group border border-gray-800/30">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 via-blue-500 to-purple-700 rounded-full flex items-center justify-center mb-2 group-hover:from-blue-700 group-hover:via-blue-600 group-hover:to-purple-800 transition-all duration-200">
                  <img src="/store.svg" alt="Store" className="w-4 h-4" />
                </div>
                <span className="text-xs text-white text-center group-hover:text-blue-200 transition-colors">Store Payment</span>
              </div>
              <div className="flex flex-col items-center p-3 bg-[#1a1a2e] rounded-xl hover:bg-[#252545] transition-all duration-200 cursor-pointer group border border-gray-800/30">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 via-blue-500 to-purple-700 rounded-full flex items-center justify-center mb-2 group-hover:from-blue-700 group-hover:via-blue-600 group-hover:to-purple-800 transition-all duration-200">
                  <img src="/pay.svg" alt="Pay" className="w-4 h-4" />
                </div>
                <span className="text-xs text-white text-center group-hover:text-blue-200 transition-colors">Pay</span>
                </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
