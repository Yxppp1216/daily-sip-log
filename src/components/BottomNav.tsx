import { Home, Calendar, BarChart3 } from 'lucide-react';

export type BottomNavView = 'home' | 'calendar' | 'stats';

interface BottomNavProps {
  currentView: BottomNavView;
  onViewChange: (view: BottomNavView) => void;
}

export const BottomNav = ({ currentView, onViewChange }: BottomNavProps) => {
  const items: { key: BottomNavView; label: string; icon: typeof Home }[] = [
    { key: 'home', label: '首页', icon: Home },
    { key: 'calendar', label: '日历', icon: Calendar },
    { key: 'stats', label: '统计', icon: BarChart3 },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-[#E5D9C9] z-40">
      <div className="max-w-6xl mx-auto grid grid-cols-3">
        {items.map(({ key, label, icon: Icon }) => {
          const active = currentView === key;
          return (
            <button
              key={key}
              onClick={() => onViewChange(key)}
              className={`flex flex-col items-center gap-1 py-3 transition-colors ${
                active ? 'text-[#604536]' : 'text-[#A68B72] hover:text-[#604536]'
              }`}
            >
              <Icon className={`w-5 h-5 ${active ? 'fill-[#F5F1E9]' : ''}`} />
              <span className={`text-xs font-medium ${active ? 'text-[#604536]' : ''}`}>{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
