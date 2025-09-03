import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";

interface AutopayItemProps {
  name: string;
  price: string;
  schedule: string;
  logoColor: string;
  logoText: string;
  isActive: boolean;
}

function AutopayItem({ name, price, schedule, logoColor, logoText, isActive }: AutopayItemProps) {
  return (
    <div className="flex justify-between items-center bg-[#0f0f1c] px-4 py-4 rounded-2xl hover:bg-[#15152a] transition-all duration-200 cursor-pointer">
      <div className="flex items-center gap-4">
        <div className={`w-10 h-10 rounded-full ${logoColor} flex items-center justify-center shadow-lg`}>
          <span className="text-white font-semibold text-sm">{logoText}</span>
        </div>
        <div>
          <p className="text-sm font-semibold text-white">{name}</p>
          <p className="text-xs text-gray-400">
            {price && `${price} • `}{schedule} • Due
          </p>
        </div>
      </div>
      <Switch
        defaultChecked={isActive}
        className="data-[state=checked]:bg-green-500 data-[state=unchecked]:bg-gray-600"
      />
    </div>
  );
}

export default function AutopaySection() {
  return (
    <div className="mb-20">
      <Card className="bg-[#101020] border-0 rounded-2xl shadow-lg p-4 card-hover">
        <h2 className="text-xl font-semibold text-white mb-4">Autopay</h2>
        <div className="space-y-3">
          <AutopayItem
            name="Netflix"
            price="$18.69"
            schedule="Monthly"
            logoColor="bg-red-500"
            logoText="N"
            isActive={true}
          />
          <AutopayItem
            name="abir tas"
            price="$30.00"
            schedule="Weekly"
            logoColor="bg-purple-500"
            logoText="J"
            isActive={true}
          />
          <AutopayItem
            name="Spotify"
            price=""
            schedule="Due"
            logoColor="bg-green-500"
            logoText="S"
            isActive={true}
          />
        </div>
      </Card>
    </div>
  );
}
