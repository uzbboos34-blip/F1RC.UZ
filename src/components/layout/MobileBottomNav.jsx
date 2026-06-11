import { Link, useLocation } from 'react-router-dom';

export default function MobileBottomNav({ items }) {
  const location = useLocation();

  const isActive = (path, exact) => {
    if (exact) return location.pathname === path;
    return location.pathname === path;
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-[hsl(0_0%_5%)] border-t border-border safe-area-pb">
      <div className="flex items-center justify-around px-2 py-2">
        {items.map((item) => {
          const active = isActive(item.path, item.exact);
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl transition-all min-w-0 flex-1
                ${active ? 'text-primary' : 'text-muted-foreground hover:text-white'}
              `}
            >
              <item.icon className={`w-5 h-5 flex-shrink-0 ${active ? 'text-primary' : ''}`} />
              <span className={`text-[10px] font-heading tracking-wide truncate ${active ? 'text-primary font-semibold' : ''}`}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}