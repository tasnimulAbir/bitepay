import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function BalanceCard() {
  return (
    <Card className="bg-[#101020] border-0 text-white rounded-3xl mb-6 card-hover">
      <CardContent className="p-6 space-y-6">
        <div>
          <p className="text-sm text-gray-400 mb-2">Available Balance</p>
          <p className="text-4xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            $1250.75
          </p>
        </div>
        <div className="flex gap-3">
          <Button className="flex-1 bg-gradient-to-r from-blue-600 via-blue-500 to-purple-700 hover:from-blue-700 hover:via-blue-600 hover:to-purple-800 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 active:scale-95">
            Add Money
          </Button>
          <Button className="flex-1 bg-[#0f0f1c] hover:bg-[#15152a] text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 active:scale-95 border border-gray-800/30">
            Withdraw
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
