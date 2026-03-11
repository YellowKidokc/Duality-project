import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { 
  Terminal, 
  Activity, 
  Database, 
  Cpu, 
  ShieldAlert, 
  Zap, 
  FileText,
  Home
} from "lucide-react";

interface ShellProps {
  children: React.ReactNode;
}

export function Shell({ children }: ShellProps) {
  const [location] = useLocation();

  const navItems = [
    { href: "/", label: "Mission Brief", icon: Home },
    { href: "/logs/DP-000-A", label: "DP-000: Assignment", icon: FileText },
    { href: "/logs/DP-000-B", label: "DP-000: Master Prompt", icon: Cpu },
    { href: "/logs/DP-00", label: "DP-00: Null Hypothesis", icon: Activity },
    { href: "/logs/DP-01", label: "DP-01: Candle in Void", icon: Zap },
    { href: "/logs/DP-04", label: "DP-04: Birth of Devil", icon: ShieldAlert },
    { href: "/logs/DP-07", label: "DP-07: Incarnation", icon: Database },
  ];

  return (
    <div className="flex min-h-screen flex-col md:flex-row bg-background text-foreground font-sans overflow-hidden">
      {/* Sidebar */}
      <aside className="w-full md:w-64 border-r border-border bg-card/50 backdrop-blur-sm flex-shrink-0 z-20">
        <div className="p-6 border-b border-border">
          <h1 className="text-xl font-display font-bold tracking-wider text-alpha text-glow">
            THEOPHYSICS
          </h1>
          <p className="text-xs text-muted-foreground mt-1 font-mono">
            SECTOR 4 // RESEARCH
          </p>
        </div>
        
        <nav className="p-4 space-y-1">
          {navItems.map((item) => {
            const isActive = location === item.href;
            const Icon = item.icon;
            
            return (
              <Link key={item.href} href={item.href}>
                <a className={cn(
                  "flex items-center gap-3 px-3 py-2 text-sm font-mono transition-all duration-200 rounded-md group",
                  isActive 
                    ? "bg-alpha/10 text-alpha border border-alpha/20 shadow-[0_0_10px_rgba(var(--alpha),0.1)]" 
                    : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                )}>
                  <Icon className={cn("w-4 h-4", isActive ? "text-alpha" : "text-muted-foreground group-hover:text-foreground")} />
                  {item.label}
                </a>
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-0 w-full p-6 border-t border-border bg-background/95">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs font-mono text-muted-foreground">SYSTEM OPTIMAL</span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 relative overflow-y-auto h-screen scrollbar-hide">
        {/* Scanline Effect */}
        <div className="absolute inset-0 pointer-events-none z-50 opacity-10 scanline" />
        
        {/* Top Bar Mobile */}
        <div className="md:hidden p-4 border-b border-border flex items-center justify-between sticky top-0 bg-background/80 backdrop-blur-md z-40">
           <h1 className="text-sm font-display font-bold text-alpha">THEOPHYSICS INSTITUTE</h1>
        </div>

        <div className="p-6 md:p-12 max-w-4xl mx-auto pb-32">
          {children}
        </div>
      </main>
    </div>
  );
}
