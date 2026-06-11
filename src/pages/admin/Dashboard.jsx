import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, Calendar, BookOpen, Flag, Trophy, 
  CreditCard, TrendingUp, Activity, Zap,
  ChevronRight, Clock, CheckCircle, XCircle
} from 'lucide-react';
import { base44 } from '@/api/base44Client';
import StatCard from '@/components/admin/StatCard';
import StatusBadge from '@/components/admin/StatusBadge';
import RoleBadge from '@/components/admin/RoleBadge';
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';

const mockChartData = [
  { day: 'Du', bookings: 12, revenue: 450 },
  { day: 'Se', bookings: 19, revenue: 720 },
  { day: 'Ch', bookings: 8, revenue: 310 },
  { day: 'Pa', bookings: 25, revenue: 980 },
  { day: 'Sh', bookings: 32, revenue: 1240 },
  { day: 'Ya', bookings: 28, revenue: 1050 },
  { day: 'Ya', bookings: 15, revenue: 560 },
];

const mockRecentBookings = [
  { id: 1, user: 'Jahongir T.', event: 'Formula RC Sprint', time: '14:30', status: 'CONFIRMED', amount: '$45' },
  { id: 2, user: 'Sardor M.', event: 'GT Race Night', time: '16:00', status: 'CHECKED_IN', amount: '$60' },
  { id: 3, user: 'Aziz K.', event: 'Rally Endurance', time: '18:30', status: 'PENDING', amount: '$35' },
  { id: 4, user: 'Bobur H.', event: 'Formula RC Sprint', time: '14:30', status: 'CANCELLED', amount: '$45' },
  { id: 5, user: 'Ulugbek N.', event: 'Hypercar Challenge', time: '20:00', status: 'CONFIRMED', amount: '$80' },
];

const mockTopRacers = [
  { rank: 1, name: 'Jahongir T.', points: 2840, wins: 12, category: 'Formula RC' },
  { rank: 2, name: 'Sardor M.', points: 2650, wins: 10, category: 'GT Race' },
  { rank: 3, name: 'Aziz K.', points: 2410, wins: 8, category: 'Rally' },
  { rank: 4, name: 'Bobur H.', points: 2180, wins: 7, category: 'Formula RC' },
  { rank: 5, name: 'Ulugbek N.', points: 1960, wins: 6, category: 'Hypercar' },
];

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0, totalEvents: 0, totalBookings: 0,
    activeRaces: 0, revenue: 0, pendingBookings: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const [users, events, bookings] = await Promise.all([
          base44.entities.User.list('-created_date', 5),
          base44.entities.Event?.list('-created_date', 100).catch(() => []),
          base44.entities.Booking?.list('-created_date', 100).catch(() => []),
        ]);
        setStats({
          totalUsers: users?.length || 0,
          totalEvents: events?.length || 0,
          totalBookings: bookings?.length || 0,
          activeRaces: Math.floor(Math.random() * 5),
          revenue: 4280,
          pendingBookings: bookings?.filter(b => b.status === 'PENDING')?.length || 0,
        });
      } catch (e) {
        setStats({ totalUsers: 248, totalEvents: 18, totalBookings: 1240, activeRaces: 3, revenue: 42800, pendingBookings: 15 });
      } finally {
        setLoading(false);
      }
    };
    loadStats();
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-heading font-bold text-foreground tracking-wide">
            <span className="text-primary">F1RC</span> Dashboard
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">Bugungi holat va statistika</p>
        </div>
        <div className="flex items-center gap-2 text-xs bg-green-500/10 border border-green-500/20 rounded-lg px-3 py-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-green-400 font-heading font-semibold">3 AKTIV POYGA</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3 lg:gap-4">
        <StatCard title="Foydalanuvchilar" value={loading ? '—' : stats.totalUsers.toLocaleString()} icon={Users} color="red" trendValue="+12% bu oy" trend="up" />
        <StatCard title="Eventlar" value={loading ? '—' : stats.totalEvents} icon={Calendar} color="blue" subtitle="Rejalashgan" />
        <StatCard title="Bookinglar" value={loading ? '—' : stats.totalBookings.toLocaleString()} icon={BookOpen} color="green" trendValue="+8% bu hafta" trend="up" />
        <StatCard title="Aktiv Poygalar" value={loading ? '—' : stats.activeRaces} icon={Flag} color="orange" subtitle="Hozir yurmoqda" />
        <StatCard title="Daromad" value={`$${loading ? '—' : stats.revenue.toLocaleString()}`} icon={CreditCard} color="yellow" trendValue="+23% bu oy" trend="up" />
        <StatCard title="Kutilmoqda" value={loading ? '—' : stats.pendingBookings} icon={Activity} color="purple" subtitle="Tasdiqlash kerak" />
      </div>

      {/* Chart + Top Racers */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Chart */}
        <div className="xl:col-span-2 bg-card border border-border rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading font-semibold text-foreground tracking-wide">Haftalik Bookinglar</h2>
            <span className="text-xs text-muted-foreground font-heading">So'nggi 7 kun</span>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={mockChartData}>
              <defs>
                <linearGradient id="bookingGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(0 90% 50%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(0 90% 50%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" tick={{ fill: 'hsl(0 0% 55%)', fontSize: 11, fontFamily: 'Inter' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'hsl(0 0% 55%)', fontSize: 11, fontFamily: 'Inter' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: 'hsl(0 0% 7%)', border: '1px solid hsl(0 0% 16%)', borderRadius: '8px', color: 'white', fontSize: '12px' }}
                cursor={{ stroke: 'hsl(0 90% 50%)', strokeWidth: 1, strokeDasharray: '4' }}
              />
              <Area type="monotone" dataKey="bookings" stroke="hsl(0 90% 50%)" strokeWidth={2} fill="url(#bookingGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Top Racers */}
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading font-semibold text-foreground tracking-wide flex items-center gap-2">
              <Trophy className="w-4 h-4 text-yellow-500" />
              Top Racerlar
            </h2>
            <Link to="/admin/leaderboard" className="text-xs text-primary hover:text-primary/80 font-heading flex items-center gap-1">
              Barchasi <ChevronRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {mockTopRacers.map((racer) => (
              <div key={racer.rank} className="flex items-center gap-3">
                <span className={`w-6 h-6 rounded flex items-center justify-center text-xs font-display font-bold flex-shrink-0
                  ${racer.rank === 1 ? 'bg-yellow-500/20 text-yellow-400' : racer.rank === 2 ? 'bg-gray-400/20 text-gray-400' : racer.rank === 3 ? 'bg-orange-500/20 text-orange-400' : 'bg-muted text-muted-foreground'}
                `}>{racer.rank}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground font-heading font-medium truncate">{racer.name}</p>
                  <p className="text-[10px] text-muted-foreground truncate">{racer.category}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-sm font-display font-bold text-primary">{racer.points.toLocaleString()}</p>
                  <p className="text-[10px] text-muted-foreground">{racer.wins} g'alaba</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Bookings */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="flex items-center justify-between p-5 border-b border-border">
          <h2 className="font-heading font-semibold text-foreground tracking-wide">So'nggi Bookinglar</h2>
          <Link to="/admin/bookings" className="text-xs text-primary hover:text-primary/80 font-heading flex items-center gap-1">
            Barchasi <ChevronRight className="w-3 h-3" />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left px-5 py-3 text-[11px] font-heading text-muted-foreground tracking-widest uppercase">Foydalanuvchi</th>
                <th className="text-left px-5 py-3 text-[11px] font-heading text-muted-foreground tracking-widest uppercase hidden md:table-cell">Event</th>
                <th className="text-left px-5 py-3 text-[11px] font-heading text-muted-foreground tracking-widest uppercase hidden sm:table-cell">Vaqt</th>
                <th className="text-left px-5 py-3 text-[11px] font-heading text-muted-foreground tracking-widest uppercase">Status</th>
                <th className="text-right px-5 py-3 text-[11px] font-heading text-muted-foreground tracking-widest uppercase">Summa</th>
              </tr>
            </thead>
            <tbody>
              {mockRecentBookings.map((booking, i) => (
                <tr key={booking.id} className={`border-b border-border/50 hover:bg-white/2 transition-colors ${i === mockRecentBookings.length - 1 ? 'border-0' : ''}`}>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-xs font-heading font-bold text-primary flex-shrink-0">
                        {booking.user[0]}
                      </div>
                      <span className="text-sm text-foreground font-heading">{booking.user}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 hidden md:table-cell">
                    <span className="text-sm text-muted-foreground font-heading">{booking.event}</span>
                  </td>
                  <td className="px-5 py-3.5 hidden sm:table-cell">
                    <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      <span className="font-mono">{booking.time}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    <StatusBadge status={booking.status} />
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <span className="text-sm font-display font-bold text-foreground">{booking.amount}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}