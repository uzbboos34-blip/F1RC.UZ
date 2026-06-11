import { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Home, Calendar, Trophy, Swords, User, Flag, Menu, X, Shield, LogOut, Bell } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import MobileBottomNav from './MobileBottomNav';
import { useAuth } from '@/lib/AuthContext';
import ThemeToggle from './ThemeToggle';

const navItems = [
  { path: '/racer', icon: Home, label: 'Bosh', exact: true },
  { path: '/racer/events', icon: Calendar, label: 'Event' },
  { path: '/racer/leaderboard', icon: Trophy, label: 'Reyting' },
  { path: '/racer/challenges', icon: Swords, label: 'Challenge' },
  { path: '/racer/profile', icon: User, label: 'Profil' },
];

export default function RacerLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const { user } = useAuth();

  const isActive = (path, exact) => exact ? location.pathname === path : location.pathname.startsWith(path);

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile overlay */}
      {sidebarOpen && <div className="fixed inset-0 bg-black/70 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* Sidebar — always fixed */}
      <aside className={`
        fixed top-0 left-0 h-full z-50 w-60 flex flex-col
        bg-sidebar border-r border-sidebar-border
        transform transition-transform duration-300
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded bg-primary flex items-center justify-center">
              <Flag className="w-3.5 h-3.5 text-white" />
            </div>
            <div>
              <span className="font-display text-sm font-bold text-sidebar-foreground tracking-wider">F1RC.UZ</span>
              <p className="text-[10px] text-green-400 font-heading tracking-widest uppercase">Racer</p>
            </div>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-muted-foreground hover:text-sidebar-foreground">
            <X className="w-4 h-4" />
          </button>
        </div>
        <nav className="flex-1 py-4 px-3 space-y-1">
          {navItems.map(item => {
            const active = isActive(item.path, item.exact);
            return (
              <Link key={item.path} to={item.path} onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-heading font-medium transition-all relative
                  ${active ? 'bg-primary/15 text-primary border border-primary/30' : 'text-sidebar-foreground hover:bg-sidebar-accent'}`}>
                {active && <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-primary rounded-r" />}
                <item.icon className={`w-4 h-4 ${active ? 'text-primary' : ''}`} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
        <div className="p-3 border-t border-sidebar-border">
          <button onClick={() => base44.auth.logout('/login')} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-sidebar-foreground hover:text-red-400 hover:bg-red-500/10 transition-all font-heading">
            <LogOut className="w-4 h-4" /><span>Chiqish</span>
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex flex-col min-h-screen lg:pl-60">
        {/* Topbar */}
        <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-md border-b border-border flex items-center justify-between px-4 h-14">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-muted-foreground hover:text-foreground p-1">
            <Menu className="w-5 h-5" />
          </button>
          <div className="hidden lg:block" />
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <button className="w-8 h-8 rounded-full bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors">
              <Bell className="w-4 h-4" />
            </button>
            <div className="w-8 h-8 rounded-full bg-green-500/20 border border-green-500/40 flex items-center justify-center text-xs font-heading font-bold text-green-400">
              {user?.full_name?.[0] || 'R'}
            </div>
          </div>
        </header>
        <main className="flex-1 p-4 lg:p-6 pb-24 lg:pb-6">
          <Outlet />
        </main>
      </div>

      {/* Mobile bottom nav */}
      <MobileBottomNav items={navItems} />
    </div>
  );
}