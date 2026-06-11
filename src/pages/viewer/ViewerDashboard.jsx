import { Link } from 'react-router-dom';
import { Radio, Calendar, Trophy, ChevronRight, Play, Clock } from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';

const mockLiveStreams = [
  { id: 1, title: 'Formula RC Sprint LIVE!', user: 'Jahongir T.', platform: 'YouTube', viewers: 234, isLive: true },
  { id: 2, title: 'GT Racing Practice', user: 'Sardor M.', platform: 'Instagram', viewers: 89, isLive: true },
];

const mockUpcomingEvents = [
  { id: 1, title: 'Formula RC Sprint Championship', date: '2025-02-15', time: '14:00', category: 'Formula RC' },
  { id: 2, title: 'GT Race Night Series', date: '2025-02-16', time: '19:00', category: 'GT RC' },
];

export default function ViewerDashboard() {
  const { user } = useAuth();

  return (
    <div className="space-y-5">
      <div>
        <p className="text-xs text-muted-foreground font-heading uppercase tracking-widest">Xush kelibsiz,</p>
        <h1 className="text-xl font-heading font-bold text-white">{user?.full_name || 'Viewer'} 👁️</h1>
      </div>

      {/* Live streams */}
      <div className="bg-card border border-green-500/20 rounded-xl overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="font-heading font-semibold text-white text-sm flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            Hozir LIVE
          </h2>
          <Link to="/viewer/streams" className="text-xs text-green-400 font-heading flex items-center gap-1">
            Barchasi <ChevronRight className="w-3 h-3" />
          </Link>
        </div>
        <div className="divide-y divide-border/50">
          {mockLiveStreams.map(stream => (
            <div key={stream.id} className="flex items-center gap-3 p-4 hover:bg-white/2 transition-colors cursor-pointer">
              <div className="w-10 h-10 rounded-xl bg-red-500/15 border border-red-500/30 flex items-center justify-center flex-shrink-0">
                <Play className="w-4 h-4 text-red-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-heading font-medium text-white truncate">{stream.title}</p>
                <p className="text-xs text-muted-foreground">{stream.user} · {stream.platform}</p>
              </div>
              <div className="flex-shrink-0 text-right">
                <span className="text-[10px] bg-red-500/15 text-red-400 border border-red-500/30 px-1.5 py-0.5 rounded font-heading font-bold">● LIVE</span>
                <p className="text-[10px] text-muted-foreground mt-0.5">{stream.viewers} ko'ruvchi</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Upcoming events */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="font-heading font-semibold text-white text-sm">Kelgusi Eventlar</h2>
          <Link to="/viewer/events" className="text-xs text-primary font-heading flex items-center gap-1">
            Barchasi <ChevronRight className="w-3 h-3" />
          </Link>
        </div>
        <div className="divide-y divide-border/50">
          {mockUpcomingEvents.map(event => (
            <div key={event.id} className="flex items-center gap-3 p-4">
              <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                <Calendar className="w-4 h-4 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-heading font-medium text-white truncate">{event.title}</p>
                <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
                  <Clock className="w-3 h-3" />
                  <span className="font-mono">{event.date} · {event.time}</span>
                </div>
              </div>
              <span className="text-[10px] text-primary font-heading font-bold tracking-widest">{event.category}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Top 5 leaderboard preview */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="font-heading font-semibold text-white text-sm flex items-center gap-2">
            <Trophy className="w-4 h-4 text-yellow-400" /> Top Racerlar
          </h2>
          <Link to="/viewer/leaderboard" className="text-xs text-primary font-heading flex items-center gap-1">
            Barchasi <ChevronRight className="w-3 h-3" />
          </Link>
        </div>
        <div className="divide-y divide-border/50">
          {[
            { rank: 1, name: 'Jahongir T.', points: 2840 },
            { rank: 2, name: 'Sardor M.', points: 2650 },
            { rank: 3, name: 'Aziz K.', points: 2410 },
          ].map(r => (
            <div key={r.rank} className="flex items-center gap-3 p-3.5">
              <span className={`w-6 h-6 rounded flex items-center justify-center text-xs font-display font-bold flex-shrink-0
                ${r.rank === 1 ? 'bg-yellow-500/20 text-yellow-400' : r.rank === 2 ? 'bg-gray-400/20 text-gray-300' : 'bg-orange-500/20 text-orange-400'}
              `}>{r.rank}</span>
              <span className="flex-1 text-sm font-heading text-white">{r.name}</span>
              <span className="text-sm font-display font-bold text-primary">{r.points.toLocaleString()}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}