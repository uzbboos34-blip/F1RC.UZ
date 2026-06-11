import { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Home, Users2, Trophy, Calendar, BarChart2, Menu, X, LogOut, Bell } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import MobileBottomNav from './MobileBottomNav';
import { useAuth } from '@/lib/AuthContext';
import ThemeToggle from './ThemeToggle';

const navItems = [
  { path: '/team-manager', icon: Home, label: 'Bosh', exact: true },
  { path: '/team-manager/team', icon: Users2, label: 'Jamoa' },
  { path: '/team-manager/events', icon: Calendar, label: 'Eventlar' },
  { path: '/team-manager/standings', icon: Trophy, label: 'Reyting' },
  { path: '/team-manager/stats', icon: BarChart2, label: 'Statistika' },
];

export default function TeamManagerLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const { user } = useAuth();

  const isActive = (path, exact) => exact ? location.pathname === path : location.pathname.startsWith(path);

  return (
    <div className="min-h-screen bg-background">
      {sidebarOpen && <div className="fixed inset-0 bg-black/70 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />}
      <aside className={`fixed top-0 left-0 h-full z-50 w-60 flex flex-col bg-sidebar border-r border-sidebar-border transform transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="flex items-center justify-between p-4 border-b border-sidebar-border">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded bg-yellow-600 flex items-center justify-center"><Users2 className="w-3.5 h-3.5 text-white" /></div>
            <div>
              <span className="font-display text-sm font-bold text-sidebar-foreground tracking-wider">F1RC.UZ</span>
              <p className="text-[10px] text-yellow-400 font-heading tracking-widest uppercase">Team Manager</p>
            </div>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-muted-foreground hover:text-sidebar-foreground"><X className="w-4 h-4" /></button>
        </div>
        <nav className="flex-1 py-4 px-3 space-y-1">
          {navItems.map(item => {
            const active = isActive(item.path, item.exact);
            return (
              <Link key={item.path} to={item.path} onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-heading font-medium transition-all relative
                  ${active ? 'bg-yellow-500/15 text-yellow-400 border border-yellow-500/30' : 'text-sidebar-foreground hover:bg-sidebar-accent'}`}>
                {active && <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-yellow-500 rounded-r" />}
                <item.icon className={`w-4 h-4 ${active ? 'text-yellow-400' : ''}`} />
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
      <div className="flex flex-col min-h-screen lg:pl-60">
        <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-md border-b border-border flex items-center justify-between px-4 h-14">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-muted-foreground hover:text-foreground p-1"><Menu className="w-5 h-5" /></button>
          <div className="hidden lg:flex items-center gap-2 text-xs text-muted-foreground">
            <div className="w-1.5 h-1.5 rounded-full bg-yellow-500 animate-pulse" />
            <span className="font-mono">TEAM MANAGER PANEL</span>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <button className="w-8 h-8 rounded-full bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-foreground"><Bell className="w-4 h-4" /></button>
            <div className="w-8 h-8 rounded-full bg-yellow-500/20 border border-yellow-500/40 flex items-center justify-center text-xs font-heading font-bold text-yellow-400">{user?.full_name?.[0] || 'M'}</div>
          </div>
        </header>
        <main className="flex-1 p-4 lg:p-6 pb-24 lg:pb-6"><Outlet /></main>
      </div>
      <MobileBottomNav items={navItems} />
    </div>
  );
}