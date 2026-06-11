import { Link } from 'react-router-dom';
import { Users2, Trophy, Calendar, BarChart2, ChevronRight, TrendingUp } from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';

const mockTeam = {
  name: 'Red Storm Racing',
  category: 'Formula RC',
  points: 8240,
  wins: 18,
  rank: 1,
  members: [
    { name: 'Jahongir T.', role: 'Asosiy Racer', points: 2840, wins: 12, status: 'FAOL' },
    { name: 'Sardor M.', role: 'Zaxira Racer', points: 2650, wins: 10, status: 'FAOL' },
    { name: 'Aziz K.', role: 'Test Racer', points: 1750, wins: 6, status: 'FAOL' },
    { name: 'Bobur H.', role: 'Zaxira', points: 1000, wins: 0, status: 'ZAXIRA' },
  ]
};

export default function TeamManagerDashboard() {
  const { user } = useAuth();

  return (
    <div className="space-y-5">
      {/* Team card */}
      <div className="bg-card border border-yellow-500/20 rounded-xl p-5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/5 rounded-full blur-2xl" />
        <div className="relative">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 rounded-xl bg-yellow-500/20 border border-yellow-500/30 flex items-center justify-center text-xl font-display font-bold text-yellow-400">
              {mockTeam.name[0]}
            </div>
            <div>
              <h1 className="text-lg font-heading font-bold text-white">{mockTeam.name}</h1>
              <p className="text-xs text-yellow-400 font-heading font-bold tracking-widest uppercase">{mockTeam.category}</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'Jamoa balli', value: mockTeam.points.toLocaleString(), color: 'text-yellow-400' },
              { label: "G'alaba", value: mockTeam.wins, color: 'text-white' },
              { label: 'Reyting', value: `#${mockTeam.rank}`, color: 'text-primary' },
            ].map(s => (
              <div key={s.label} className="bg-background/50 rounded-lg p-2.5 text-center">
                <p className={`text-lg font-display font-bold ${s.color}`}>{s.value}</p>
                <p className="text-[10px] text-muted-foreground font-heading">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick links */}
      <div className="grid grid-cols-2 gap-3">
        {[
          { to: '/team-manager/team', icon: Users2, label: 'Jamoa A\'zolari', color: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20' },
          { to: '/team-manager/events', icon: Calendar, label: 'Eventlar', color: 'text-blue-400 bg-blue-500/10 border-blue-500/20' },
          { to: '/team-manager/standings', icon: Trophy, label: 'Reyting', color: 'text-primary bg-primary/10 border-primary/20' },
          { to: '/team-manager/stats', icon: BarChart2, label: 'Statistika', color: 'text-green-400 bg-green-500/10 border-green-500/20' },
        ].map(item => (
          <Link key={item.to} to={item.to} className={`bg-card border rounded-xl p-4 flex items-center gap-3 hover:border-opacity-60 transition-all ${item.color}`}>
            <item.icon className="w-5 h-5 flex-shrink-0" />
            <span className="text-sm font-heading font-semibold text-white">{item.label}</span>
            <ChevronRight className="w-4 h-4 ml-auto text-muted-foreground" />
          </Link>
        ))}
      </div>

      {/* Members */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="font-heading font-semibold text-white text-sm">Jamoa A'zolari</h2>
          <Link to="/team-manager/team" className="text-xs text-yellow-400 hover:text-yellow-300 font-heading flex items-center gap-1">
            Barchasi <ChevronRight className="w-3 h-3" />
          </Link>
        </div>
        <div className="divide-y divide-border/50">
          {mockTeam.members.map(member => (
            <div key={member.name} className="flex items-center gap-3 p-4">
              <div className="w-8 h-8 rounded-full bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center text-xs font-heading font-bold text-yellow-400 flex-shrink-0">
                {member.name[0]}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-heading font-medium text-white">{member.name}</p>
                <p className="text-xs text-muted-foreground">{member.role}</p>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-sm font-display font-bold text-yellow-400">{member.points.toLocaleString()}</p>
                <p className="text-[10px] text-muted-foreground">{member.wins} g'alaba</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}