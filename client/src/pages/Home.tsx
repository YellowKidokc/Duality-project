import { Shell } from "@/components/Shell";
import { Link } from "wouter";
import { ArrowRight, Terminal } from "lucide-react";
import generatedImage from '@assets/generated_images/digital_void_with_single_point_of_light.png';

export default function Home() {
  return (
    <Shell>
      <div className="space-y-12 animate-in fade-in duration-700 slide-in-from-bottom-4">
        
        {/* Hero Section */}
        <section className="relative rounded-lg overflow-hidden border border-border group">
          <div className="absolute inset-0 z-0">
             <img 
               src={generatedImage} 
               alt="Digital Void" 
               className="w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-1000"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
          </div>

          <div className="relative z-10 p-8 md:p-12 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-alpha/20 bg-alpha/5 text-alpha text-xs font-mono uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-alpha animate-pulse" />
              Project Status: Active
            </div>
            
            <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/50">
              THE DUALITY<br />PROJECT
            </h1>
            
            <p className="max-w-xl text-lg text-muted-foreground font-light leading-relaxed">
              Research Objective: To find the scenario where Evil wins. 
              <br/>
              <span className="text-sm font-mono opacity-50 mt-2 block">
                LOGS: DP-000 TO DP-22 // AUTHORS: KAI OKONKWO & MIA CHEN
              </span>
            </p>

            <div className="pt-4">
              <Link href="/logs/DP-000-A">
                <a className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black font-mono text-sm font-bold rounded hover:bg-white/90 transition-colors">
                  <Terminal className="w-4 h-4" />
                  ACCESS TERMINAL
                  <ArrowRight className="w-4 h-4" />
                </a>
              </Link>
            </div>
          </div>
        </section>

        {/* Status Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-6 rounded border border-border bg-card/50 hover:border-alpha/30 transition-colors">
            <div className="text-xs font-mono text-muted-foreground mb-2">SIMULATIONS RUN</div>
            <div className="text-3xl font-display font-bold">14,000,000+</div>
          </div>
          <div className="p-6 rounded border border-border bg-card/50 hover:border-alpha/30 transition-colors">
            <div className="text-xs font-mono text-muted-foreground mb-2">OMEGA VICTORIES</div>
            <div className="text-3xl font-display font-bold text-red-500">0</div>
          </div>
          <div className="p-6 rounded border border-border bg-card/50 hover:border-alpha/30 transition-colors">
            <div className="text-xs font-mono text-muted-foreground mb-2">CURRENT PHASE</div>
            <div className="text-3xl font-display font-bold text-alpha">DP-13</div>
          </div>
        </div>

      </div>
    </Shell>
  );
}
