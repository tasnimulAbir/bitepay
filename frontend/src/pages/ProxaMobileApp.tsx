import Header from '@/components/Header';
import BalanceCard from '@/components/BalanceCard';
import QuickActions from '@/components/QuickActions';
import AutopaySection from '@/components/AutopaySection';
import BottomNavigation from '@/components/BottomNavigation';

export default function ProxaMobileApp() {
  return (
    <div className="min-h-screen bg-black text-white font-sans relative overflow-x-hidden">
      {/* Background with subtle geometric shapes */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -left-20 top-20 w-40 h-40 bg-purple-900/20 rounded-full blur-3xl"></div>
        <div className="absolute -right-20 bottom-20 w-40 h-40 bg-purple-800/20 rounded-full blur-3xl"></div>
        <div className="absolute left-1/2 top-1/2 w-32 h-32 bg-purple-700/10 rounded-full blur-2xl"></div>
      </div>

      {/* Main Content - Scrollable Area */}
      <div className="relative z-10 max-w-md mx-auto px-6 pt-8 pb-40">
        <Header />
        <BalanceCard />
        <QuickActions />
        <AutopaySection />
      </div>

      {/* Bottom Navigation - Fixed at bottom */}
      <BottomNavigation />
    </div>
  );
}
