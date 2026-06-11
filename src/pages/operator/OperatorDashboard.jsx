import { Link } from 'react-router-dom';
import { BookOpen, Flag, QrCode, Users, ChevronRight, Clock, CheckCircle } from 'lucide-react';
import StatusBadge from '@/components/admin/StatusBadge';
import { useAuth } from '@/lib/AuthContext';

const mockTodayBookings = [
  { id: 'BK-001', user: 'Jahongir T.', slot: '14:30', vehicle: 'Ferrari F1RC', status: 'CONFIRMED' },
  { id: 'BK-002', user: 'Sardor M.', slot: '16:00', vehicle: 'GT Racer Pro', status: 'CHECKED_IN' },
  { id: 'BK-003', user: 'Aziz K.', slot: '18:30', vehicle: 'Rally Monster', status: 'PENDING' },
];

export default function OperatorDashboard() {
  const { user } = useAuth();

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="bg-card border border-blue-500/20 rounded-xl p-4">
        <p className="text-xs text-blue-400 font-heading uppercase tracking-widest">Operator</p>
        <h1 className="text-lg font-heading font-bold text-white mt-0.5">{user?.full_name || 'Operator'}</h1>
        <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
          <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
          <span className="font-mono">F1RC ARENA · AKTIV SESSIYA: 1</span>
        </div>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Bugun', value: '12', sub: 'booking', color: 'text-blue-400 border-blue-500/20 bg-blue-500/5' },
          { label: 'Check-In', value: '8', sub: 'bajarildi', color: 'text-green-400 border-green-500/20 bg-green-500/5' },
          { label: 'Kutilmoqda', value: '3', sub: 'tasdiqlash', color: 'text-yellow-400 border-yellow-500/20 bg-yellow-500/5' },
          { label: 'Aktiv', value: '1', sub: 'sessiya', color: 'text-primary border-primary/20 bg-primary/5' },
        ].map(s => (
          <div key={s.label} className={`border rounded-xl p-3 ${s.color}`}>
            <p className="text-2xl font-display font-bold">{s.value}</p>
            <p className="text-xs text-muted-foreground font-heading">{s.label}</p>
            <p className="text-[10px] text-muted-foreground">{s.sub}</p>
          </div>
        ))}
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-2 gap-3">
        <Link to="/operator/checkin" className="bg-card border border-border hover:border-primary/40 rounded-xl p-4 flex flex-col items-center gap-2 text-center transition-all group">
          <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-all">
            <QrCode className="w-5 h-5 text-primary" />
          </div>
          <span className="text-sm font-heading font-semibold text-white">QR Check-In</span>
          <span className="text-xs text-muted-foreground">Racerni kiriting</span>
        </Link>
        <Link to="/operator/sessions" className="bg-card border border-border hover:border-blue-500/40 rounded-xl p-4 flex flex-col items-center gap-2 text-center transition-all group">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center group-hover:bg-blue-500/20 transition-all">
            <Flag className="w-5 h-5 text-blue-400" />
          </div>
          <span className="text-sm font-heading font-semibold text-white">Sessiya</span>
          <span className="text-xs text-muted-foreground">Boshqarish</span>
        </Link>
      </div>

      {/* Today's bookings */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="font-heading font-semibold text-white text-sm">Bugungi Bookinglar</h2>
          <Link to="/operator/bookings" className="text-xs text-blue-400 hover:text-blue-300 font-heading flex items-center gap-1">
            Barchasi <ChevronRight className="w-3 h-3" />
          </Link>
        </div>
        <div className="divide-y divide-border/50">
          {mockTodayBookings.map(b => (
            <div key={b.id} className="flex items-center gap-3 p-4">
              <div className="w-8 h-8 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-xs font-heading font-bold text-blue-400 flex-shrink-0">
                {b.user[0]}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-heading font-medium text-white">{b.user}</p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Clock className="w-3 h-3" /><span className="font-mono">{b.slot}</span>
                  <span>· {b.vehicle}</span>
                </div>
              </div>
              <StatusBadge status={b.status} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}