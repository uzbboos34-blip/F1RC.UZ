import { Sun, Moon, Zap } from 'lucide-react';
import { useTheme } from '@/lib/ThemeContext';

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  const cycleTheme = () => {
    if (theme === 'dark') setTheme('night');
    else if (theme === 'night') setTheme('light');
    else setTheme('dark');
  };

  const getThemeDetails = () => {
    switch (theme) {
      case 'light':
        return { icon: Sun, label: 'Yorug\' rejim', color: 'text-amber-500' };
      case 'night':
        return { icon: Zap, label: 'OLED Tungi rejim', color: 'text-violet-400' };
      case 'dark':
      default:
        return { icon: Moon, label: 'Carbon Qorong\'u rejim', color: 'text-primary' };
    }
  };

  const { icon: Icon, label, color } = getThemeDetails();

  return (
    <button
      onClick={cycleTheme}
      title={label}
      aria-label={label}
      className="w-8 h-8 rounded-full bg-card hover:bg-secondary border border-border flex items-center justify-center text-muted-foreground hover:text-foreground transition-all duration-300 relative group overflow-hidden"
    >
      <div className="transition-transform duration-500 ease-out transform group-hover:scale-110 active:scale-95 flex items-center justify-center">
        <Icon className={`w-4 h-4 ${color} transition-colors duration-300`} />
      </div>
    </button>
  );
}
