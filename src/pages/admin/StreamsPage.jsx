import { useState } from 'react';
import { Radio, Search, CheckCircle, XCircle, ExternalLink, Eye } from 'lucide-react';

const mockStreams = [
  { id: 1, title: 'Formula RC Sprint LIVE!', user: 'Jahongir T.', platform: 'YouTube', url: 'https://youtube.com/live/...', status: 'LIVE', clicks: 1240, isFeatured: true, startedAt: '14:30' },
  { id: 2, title: 'GT Racing - Practice Session', user: 'Sardor M.', platform: 'Instagram', url: 'https://instagram.com/live/...', status: 'APPROVED', clicks: 450, isFeatured: false, startedAt: null },
  { id: 3, title: 'Rally Endurance Race Day', user: 'Aziz K.', platform: 'Telegram', url: 'https://t.me/...', status: 'PENDING', clicks: 0, isFeatured: false, startedAt: null },
  { id: 4, title: 'Hypercar Challenge Highlights', user: 'Bobur H.', platform: 'YouTube', url: 'https://youtube.com/...', status: 'REJECTED', clicks: 0, isFeatured: false, startedAt: null },
  { id: 5, title: 'F1RC Arena Tour', user: 'Ulugbek N.', platform: 'Instagram', url: 'https://instagram.com/...', status: 'OFFLINE', clicks: 890, isFeatured: false, startedAt: null },
];

const statusConfig = {
  LIVE: { bg: 'bg-green-500/15', text: 'text-green-400', dot: 'bg-green-400 animate-pulse', label: 'LIVE' },
  APPROVED: { bg: 'bg-blue-500/15', text: 'text-blue-400', dot: 'bg-blue-400', label: 'Tasdiqlangan' },
  PENDING: { bg: 'bg-yellow-500/15', text: 'text-yellow-400', dot: 'bg-yellow-400', label: 'Kutilmoqda' },
  REJECTED: { bg: 'bg-red-500/15', text: 'text-red-400', dot: 'bg-red-400', label: 'Rad etildi' },
  OFFLINE: { bg: 'bg-gray-500/15', text: 'text-gray-400', dot: 'bg-gray-400', label: 'Offline' },
};

const platformColors = {
  YouTube: 'text-red-400',
  Instagram: 'text-pink-400',
  Telegram: 'text-blue-400',
  Twitch: 'text-purple-400',
};

export default function StreamsPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  const filtered = mockStreams.filter(s => {
    const matchSearch = !search || s.title.toLowerCase().includes(search.toLowerCase()) || s.user.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'ALL' || s.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-heading font-bold text-white tracking-wide flex items-center gap-2">
          <Radio className="w-6 h-6 text-primary" />
          Streamlar
        </h1>
        <p className="text-sm text-muted-foreground mt-0.5">Racer live stream moderatsiyasi</p>
      </div>

      {/* Live banner */}
      {mockStreams.filter(s => s.status === 'LIVE').map(s => (
        <div key={s.id} className="bg-green-500/10 border border-green-500/30 rounded-xl p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <div>
              <p className="text-sm font-heading font-semibold text-green-400">🔴 HOZIR LIVE: {s.user}</p>
              <p className="text-xs text-muted-foreground">{s.title} · {s.platform}</p>
            </div>
          </div>
          <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-xs text-green-400 hover:text-green-300 flex items-center gap-1 font-heading">
            Ko'rish <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      ))}

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Stream qidirish..." className="w-full bg-card border border-border rounded-lg pl-9 pr-4 py-2.5 text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:border-primary" />
        </div>
        <div className="flex gap-2 flex-wrap">
          {['ALL', 'LIVE', 'PENDING', 'APPROVED', 'REJECTED', 'OFFLINE'].map(s => (
            <button key={s} onClick={() => setStatusFilter(s)} className={`px-3 py-2 rounded-lg text-xs font-heading font-semibold tracking-wide transition-all ${statusFilter === s ? 'bg-primary text-white' : 'bg-card border border-border text-muted-foreground hover:text-white hover:border-white/20'}`}>
              {s === 'ALL' ? 'Barchasi' : s}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map(stream => {
          const sc = statusConfig[stream.status];
          return (
            <div key={stream.id} className="bg-card border border-border rounded-xl overflow-hidden hover:border-primary/20 transition-all">
              {stream.status === 'LIVE' && <div className="h-0.5 bg-gradient-to-r from-green-500 to-transparent" />}
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-heading font-semibold ${sc.bg} ${sc.text}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${sc.dot}`} />
                    {sc.label}
                  </span>
                  <span className={`text-xs font-heading font-bold ${platformColors[stream.platform] || 'text-muted-foreground'}`}>{stream.platform}</span>
                </div>
                <h3 className="text-sm font-heading font-semibold text-white mb-0.5 leading-snug">{stream.title}</h3>
                <p className="text-xs text-muted-foreground mb-3">@{stream.user}</p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                  <Eye className="w-3 h-3" />
                  <span>{stream.clicks.toLocaleString()} click</span>
                  {stream.startedAt && <span>· Boshlandi: {stream.startedAt}</span>}
                </div>
                {stream.status === 'PENDING' && (
                  <div className="flex gap-2">
                    <button className="flex-1 flex items-center justify-center gap-1 bg-green-500/10 border border-green-500/30 hover:bg-green-500 hover:text-white text-green-400 rounded-lg py-1.5 text-xs font-heading font-semibold transition-all">
                      <CheckCircle className="w-3 h-3" />
                      Tasdiqlash
                    </button>
                    <button className="flex-1 flex items-center justify-center gap-1 bg-red-500/10 border border-red-500/30 hover:bg-red-500 hover:text-white text-red-400 rounded-lg py-1.5 text-xs font-heading font-semibold transition-all">
                      <XCircle className="w-3 h-3" />
                      Rad etish
                    </button>
                  </div>
                )}
                {(stream.status === 'APPROVED' || stream.status === 'LIVE') && (
                  <a href={stream.url} target="_blank" rel="noopener noreferrer" className="w-full flex items-center justify-center gap-2 bg-card border border-border hover:border-primary/30 hover:text-primary text-muted-foreground rounded-lg py-1.5 text-xs font-heading font-semibold transition-all">
                    <ExternalLink className="w-3 h-3" />
                    Ko'rish
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}