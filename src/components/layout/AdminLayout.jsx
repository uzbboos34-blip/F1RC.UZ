import { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, Users, Calendar, BookOpen, 
  Flag, Trophy, Users2, CreditCard, Activity,
  Settings, LogOut, Menu, X, ChevronRight,
  Shield, Zap, Radio
} from 'lucide-react';
import { base44 } from '@/api/base44Client';
import MobileBottomNav from './MobileBottomNav';
import ThemeToggle from './ThemeToggle';

const mobileNavItems = [
  { path: '/admin', icon: LayoutDashboard, label: 'Bosh', exact: true },
  { path: '/admin/users', icon: Users, label: 'Users' },
  { path: '/admin/bookings', icon: BookOpen, label: 'Booking' },
  { path: '/admin/events', icon: Calendar, label: 'Event' },
  { path: '/admin/audit-logs', icon: Activity, label: 'Audit' },
];

const navItems = [
  { path: '/admin', icon: LayoutDashboard, label: 'Dashboard', exact: true },
  { path: '/admin/users', icon: Users, label: 'Foydalanuvchilar' },
  { path: '/admin/events', icon: Calendar, label: 'Eventlar' },
  { path: '/admin/bookings', icon: BookOpen, label: 'Bookinglar' },
  { path: '/admin/race-sessions', icon: Flag, label: 'Poyga Sessiyalar' },
  { path: '/admin/leaderboard', icon: Trophy, label: 'Leaderboard' },
  { path: '/admin/teams', icon: Users2, label: 'Jamoalar' },
  { path: '/admin/seasons', icon: Zap, label: 'Seasons' },
  { path: '/admin/streams', icon: Radio, label: 'Streamlar' },
  { path: '/admin/payments', icon: CreditCard, label: "To'lovlar" },
  { path: '/admin/audit-logs', icon: Activity, label: 'Audit Log' },
];

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const isActive = (path, exact) => {
    if (exact) return location.pathname === path;
    return location.pathname.startsWith(path);
  };

  const handleLogout = () => {
    base44.auth.logout('/login');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/70 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed top-0 left-0 h-full z-50 w-64 flex flex-col
        bg-sidebar border-r border-sidebar-border
        transform transition-transform duration-300 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Logo */}
        <div className="flex items-center justify-between p-5 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-primary flex items-center justify-center">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="font-display text-sm font-bold text-sidebar-foreground tracking-wider">F1RC.UZ</span>
              <p className="text-[10px] text-muted-foreground font-heading tracking-widest uppercase">Superadmin</p>
            </div>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-muted-foreground hover:text-sidebar-foreground">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {navItems.map((item) => {
            const active = isActive(item.path, item.exact);
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-heading font-medium
                  transition-all duration-200 group relative
                  ${active 
                    ? 'bg-primary/15 text-primary border border-primary/30' 
                    : 'text-sidebar-foreground hover:bg-sidebar-accent'
                  }
                `}
              >
                {active && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6 bg-primary rounded-r" />
                )}
                <item.icon className={`w-4 h-4 flex-shrink-0 ${active ? 'text-primary' : 'group-hover:text-sidebar-foreground'}`} />
                <span className="tracking-wide">{item.label}</span>
                {active && <ChevronRight className="w-3 h-3 ml-auto text-primary" />}
              </Link>
            );
          })}
        </nav>

        {/* Bottom */}
        <div className="p-3 border-t border-border space-y-1">
          <Link
            to="/admin/settings"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-sidebar-foreground hover:bg-sidebar-accent transition-all font-heading"
          >
            <Settings className="w-4 h-4" />
            <span>Sozlamalar</span>
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-sidebar-foreground hover:text-red-400 hover:bg-red-500/10 transition-all font-heading"
          >
            <LogOut className="w-4 h-4" />
            <span>Chiqish</span>
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex flex-col min-h-screen lg:pl-64">
        {/* Topbar */}
        <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-md border-b border-border flex items-center justify-between px-4 h-14">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden text-muted-foreground hover:text-foreground p-1"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="hidden lg:flex items-center gap-2 text-xs text-muted-foreground">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            <span className="font-mono">TIZIM FAOL</span>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <div className="text-right hidden sm:block">
              <p className="text-xs font-heading font-semibold text-foreground tracking-wide">SUPERADMIN</p>
              <p className="text-[10px] text-muted-foreground">admin@f1rc.uz</p>
            </div>
            <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center">
              <Shield className="w-4 h-4 text-primary" />
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-auto p-4 lg:p-6 pb-24 lg:pb-6">
          <Outlet />
        </main>
      </div>

      {/* Mobile bottom nav */}
      <MobileBottomNav items={mobileNavItems} />
    </div>
  );
}