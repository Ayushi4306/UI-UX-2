import React from 'react';
import { 
  ArrowLeft, 
  MoreVertical, 
  Edit3, 
  Settings, 
  Bell, 
  Lock, 
  HelpCircle, 
  Moon, 
  LogOut,
  ChevronRight,
  Home,
  Search,
  User
} from 'lucide-react';
import { ImageWithFallback } from './components/figma/ImageWithFallback';

const THEME = {
  primary: '#6C63FF',
  secondary: '#C8BBFF',
  bg: '#F8F8FA',
  textPrimary: '#111827',
  textSecondary: '#6B7280',
};

const Header = () => (
  <header className="flex items-center justify-between pt-14 pb-4 px-6 bg-[#F8F8FA] sticky top-0 z-10">
    <button className="p-2 -ml-2 rounded-full hover:bg-black/5 transition-colors">
      <ArrowLeft size={24} color={THEME.textPrimary} />
    </button>
    <h1 className="text-lg font-semibold" style={{ color: THEME.textPrimary }}>Profile</h1>
    <button className="p-2 -mr-2 rounded-full hover:bg-black/5 transition-colors">
      <MoreVertical size={24} color={THEME.textPrimary} />
    </button>
  </header>
);

const ProfileCard = () => (
  <div className="relative w-full max-w-[350px] mx-auto bg-white rounded-[24px] shadow-[0_12px_40px_-12px_rgba(0,0,0,0.08)] p-6 overflow-hidden mt-2">
    {/* Decorative abstract circular shape */}
    <div 
      className="absolute -top-12 -right-12 w-32 h-32 rounded-full opacity-20"
      style={{ background: THEME.primary, filter: 'blur(20px)' }}
    />
    
    <div className="relative z-10 flex flex-col items-center">
      <div className="relative w-[100px] h-[100px] rounded-full overflow-hidden border-4 border-white shadow-sm mb-4">
        <ImageWithFallback 
          src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBzbWlsaW5nJTIwZmVtYWxlJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzgxOTU2MTU1fDA&ixlib=rb-4.1.0&q=80&w=1080" 
          alt="Sneha Kaur"
          className="w-full h-full object-cover"
        />
      </div>
      
      <h2 className="text-[32px] font-bold leading-tight mb-1" style={{ color: THEME.textPrimary, fontFamily: 'Poppins, sans-serif' }}>
        Sneha Kaur
      </h2>
      <p className="text-[15px] font-medium mb-3" style={{ color: THEME.primary }}>
        UI/UX Designer
      </p>
      
      <p className="text-center text-[14px] leading-relaxed mb-6" style={{ color: THEME.textSecondary }}>
        "Passionate designer who loves creating clean and user-friendly experiences."
      </p>
      
      <button 
        className="flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl text-white font-medium shadow-md hover:shadow-lg transition-all active:scale-[0.98]"
        style={{ background: `linear-gradient(135deg, ${THEME.primary} 0%, #8982FF 100%)` }}
      >
        <Edit3 size={18} />
        Edit Profile
      </button>
    </div>
  </div>
);

const StatsCard = () => (
  <div className="w-full max-w-[350px] mx-auto mt-6 bg-white rounded-[20px] shadow-[0_8px_30px_-12px_rgba(0,0,0,0.06)] py-5 px-4 flex items-center justify-between divide-x divide-gray-100">
    <div className="flex-1 flex flex-col items-center">
      <span className="text-xl font-bold" style={{ color: THEME.textPrimary }}>128</span>
      <span className="text-[13px] mt-1" style={{ color: THEME.textSecondary }}>Posts</span>
    </div>
    <div className="flex-1 flex flex-col items-center">
      <span className="text-xl font-bold" style={{ color: THEME.textPrimary }}>5.2K</span>
      <span className="text-[13px] mt-1" style={{ color: THEME.textSecondary }}>Followers</span>
    </div>
    <div className="flex-1 flex flex-col items-center">
      <span className="text-xl font-bold" style={{ color: THEME.textPrimary }}>890</span>
      <span className="text-[13px] mt-1" style={{ color: THEME.textSecondary }}>Following</span>
    </div>
  </div>
);

const Highlights = () => {
  const items = [
    { name: 'Work', image: 'https://images.unsplash.com/photo-1571624436279-b272aff752b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b3JrJTIwb2ZmaWNlJTIwZGVza3xlbnwxfHx8fDE3ODE5NTYxNTd8MA&ixlib=rb-4.1.0&q=80&w=1080' },
    { name: 'Travel', image: 'https://images.unsplash.com/photo-1604223190546-a43e4c7f29d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmF2ZWwlMjBsYW5kc2NhcGUlMjBtb3VudGFpbnxlbnwxfHx8fDE3ODE5NTYxNTh8MA&ixlib=rb-4.1.0&q=80&w=1080' },
    { name: 'Design', image: 'https://images.unsplash.com/photo-1576153192396-180ecef2a715?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ24lMjB1aSUyMHdpcmVmcmFtZXxlbnwxfHx8fDE3ODE5NTYxNTh8MA&ixlib=rb-4.1.0&q=80&w=1080' },
    { name: 'Life', image: 'https://images.unsplash.com/photo-1464979681340-bdd28a61699e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaWZlJTIwY29mZmVlJTIwc2hvcCUyMGZyaWVuZHN8ZW58MXx8fHwxNzgxOTU2MTU4fDA&ixlib=rb-4.1.0&q=80&w=1080' },
  ];

  return (
    <div className="w-full max-w-[350px] mx-auto mt-8">
      <div className="flex items-center gap-5 overflow-x-auto no-scrollbar pb-2 px-1">
        {items.map((item, index) => (
          <div key={index} className="flex flex-col items-center gap-2 shrink-0 cursor-pointer">
            <div 
              className="w-[68px] h-[68px] rounded-full p-[2.5px]"
              style={{ background: `linear-gradient(45deg, ${THEME.primary}, ${THEME.secondary})` }}
            >
              <div className="w-full h-full rounded-full border-2 border-white overflow-hidden bg-white">
                <ImageWithFallback src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
            </div>
            <span className="text-[13px] font-medium" style={{ color: THEME.textPrimary }}>{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const SettingsRow = ({ icon: Icon, label, rightElement, isDestructive }: { icon: any, label: string, rightElement?: React.ReactNode, isDestructive?: boolean }) => (
  <div className="flex items-center justify-between h-[60px] cursor-pointer hover:bg-black/[0.02] transition-colors px-5">
    <div className="flex items-center gap-4">
      <div className={`p-2 rounded-xl ${isDestructive ? 'bg-red-50 text-red-500' : 'bg-[#F8F8FA] text-[#6B7280]'}`}>
        <Icon size={20} className={isDestructive ? 'text-red-500' : ''} style={!isDestructive ? { color: THEME.textSecondary } : {}} />
      </div>
      <span className={`text-[15px] font-medium ${isDestructive ? 'text-red-500' : ''}`} style={!isDestructive ? { color: THEME.textPrimary } : {}}>
        {label}
      </span>
    </div>
    {rightElement || <ChevronRight size={20} color="#D1D5DB" />}
  </div>
);

const SettingsCard = () => (
  <div className="w-full max-w-[350px] mx-auto mt-8 mb-28 bg-white rounded-[24px] shadow-[0_8px_40px_-12px_rgba(0,0,0,0.06)] overflow-hidden divide-y divide-gray-50 border border-gray-50/50">
    <SettingsRow icon={Settings} label="Account Settings" />
    <SettingsRow icon={Bell} label="Notifications" />
    <SettingsRow icon={Lock} label="Privacy" />
    <SettingsRow icon={HelpCircle} label="Help & Support" />
    <SettingsRow 
      icon={Moon} 
      label="Dark Mode" 
      rightElement={
        <div className="w-12 h-7 rounded-full p-1 cursor-pointer transition-colors" style={{ backgroundColor: THEME.primary }}>
          <div className="w-5 h-5 bg-white rounded-full translate-x-5 transition-transform shadow-sm" />
        </div>
      } 
    />
    <SettingsRow icon={LogOut} label="Logout" isDestructive />
  </div>
);

const BottomNav = () => (
  <div className="absolute bottom-0 left-0 right-0 z-20 flex justify-center w-full pointer-events-none">
    <div className="w-full bg-white rounded-t-[32px] shadow-[0_-8px_30px_-10px_rgba(0,0,0,0.08)] flex items-center justify-around h-[88px] px-6 pb-6 pt-4 pointer-events-auto">
      <button className="flex flex-col items-center gap-1 p-2">
        <Home size={24} color="#A0A0A0" />
      </button>
      <button className="flex flex-col items-center gap-1 p-2">
        <Search size={24} color="#A0A0A0" />
      </button>
      <button className="flex flex-col items-center gap-1 p-2">
        <Bell size={24} color="#A0A0A0" />
      </button>
      <button className="flex flex-col items-center gap-1 p-2">
        <User size={24} color={THEME.primary} className="drop-shadow-sm" />
        <div className="w-1 h-1 rounded-full mt-1" style={{ backgroundColor: THEME.primary }} />
      </button>
    </div>
  </div>
);

const IOSStatusBar = () => (
  <div className="absolute top-0 left-0 right-0 h-[54px] px-[26px] flex items-center justify-between z-50 pointer-events-none">
    {/* Time */}
    <span className="text-[15px] font-semibold text-black tracking-[-0.2px] mt-1 ml-1" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      11:09
    </span>
    
    {/* Icons */}
    <div className="flex items-center gap-[5px] mt-1 mr-1">
      {/* Cellular Signal */}
      <div className="flex items-end gap-[1.5px] h-[10.5px] mb-[1px]">
        <div className="w-[3px] h-[4px] bg-black rounded-[1px]" />
        <div className="w-[3px] h-[6px] bg-black rounded-[1px]" />
        <div className="w-[3px] h-[8px] bg-black rounded-[1px]" />
        <div className="w-[3px] h-[10.5px] bg-black rounded-[1px]" />
      </div>
      
      {/* Wi-Fi */}
      <svg width="16" height="12" viewBox="0 0 16 12" fill="none" xmlns="http://www.w3.org/2000/svg" className="mb-[1px]">
        <path d="M8 12C8.82843 12 9.5 11.3284 9.5 10.5C9.5 9.67157 8.82843 9 8 9C7.17157 9 6.5 9.67157 6.5 10.5C6.5 11.3284 7.17157 12 8 12Z" fill="black"/>
        <path d="M3.5 6.5C5.98528 4.01472 10.0147 4.01472 12.5 6.5" stroke="black" strokeWidth="1.8" strokeLinecap="round"/>
        <path d="M1 3.5C4.86599 -0.365993 11.134 -0.365993 15 3.5" stroke="black" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
      
      {/* Battery */}
      <div className="flex items-center gap-[1px]">
        <div className="w-[23px] h-[12px] border-[1.2px] border-black rounded-[4px] p-[1.5px] flex items-center">
          <div className="w-full h-[6.5px] bg-black rounded-[1.5px]" />
        </div>
        <div className="w-[1.5px] h-[4px] bg-black rounded-r-[3px] opacity-80" />
      </div>
    </div>
  </div>
);

const MobileAppScreen = () => {
  return (
    <div className="relative h-full w-full font-sans pb-4 overflow-y-auto no-scrollbar" style={{ backgroundColor: THEME.bg, fontFamily: 'Poppins, sans-serif' }}>
      <Header />
      <main className="px-4 pb-20">
        <ProfileCard />
        <StatsCard />
        <Highlights />
        <SettingsCard />
      </main>
      <BottomNav />
    </div>
  );
};

export default function App() {
  return (
    <div className="min-h-screen w-full bg-[#E5E7EB] flex items-center justify-center py-10" style={{ fontFamily: 'Poppins, sans-serif' }}>
      <style dangerouslySetInnerHTML={{__html: `
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
      
      {/* iPhone 17 Pro Mockup Frame */}
      <div className="relative w-[393px] h-[852px] bg-black rounded-[55px] p-[6px] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] border-[2px] border-[#3a3a3c] flex-shrink-0">
        
        {/* Physical Buttons (Decorative) */}
        {/* Action Button */}
        <div className="absolute left-[-4px] top-[180px] w-[2px] h-[26px] bg-[#3a3a3c] rounded-l-md" />
        {/* Volume Up */}
        <div className="absolute left-[-4px] top-[230px] w-[2px] h-[60px] bg-[#3a3a3c] rounded-l-md" />
        {/* Volume Down */}
        <div className="absolute left-[-4px] top-[305px] w-[2px] h-[60px] bg-[#3a3a3c] rounded-l-md" />
        {/* Power Button */}
        <div className="absolute right-[-4px] top-[250px] w-[2px] h-[90px] bg-[#3a3a3c] rounded-r-md" />

        {/* Screen Content Wrapper */}
        <div className="relative w-full h-full bg-[#F8F8FA] rounded-[48px] overflow-hidden">
          {/* iOS Status Bar */}
          <IOSStatusBar />

          {/* Dynamic Island */}
          <div className="absolute top-[12px] left-1/2 -translate-x-1/2 w-[120px] h-[35px] bg-black rounded-full z-50 flex items-center justify-end px-3">
            <div className="w-3 h-3 rounded-full bg-[#111] border border-gray-800 mr-1 opacity-70" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#050505] border border-gray-800 shadow-[0_0_1px_rgba(255,255,255,0.1)]" />
          </div>
          
          <MobileAppScreen />
        </div>
      </div>
    </div>
  );
}
