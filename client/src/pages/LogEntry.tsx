import { Shell } from "@/components/Shell";
import { logs } from "@/lib/logs";
import { useLocation } from "wouter";
import ReactMarkdown from "react-markdown";
import NotFound from "@/pages/not-found";
import { ScrollArea } from "@/components/ui/scroll-area";

interface LogEntryProps {
  id: string;
}

export default function LogEntry({ id }: LogEntryProps) {
  const log = logs.find((l) => l.id === id);
  const [_, setLocation] = useLocation();

  if (!log) {
    return <NotFound />;
  }

  // Find next log index
  const currentIndex = logs.findIndex(l => l.id === id);
  const nextLog = logs[currentIndex + 1];
  const prevLog = logs[currentIndex - 1];

  return (
    <Shell>
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
        
        {/* Header */}
        <div className="space-y-2 border-b border-border pb-8">
          <div className="flex items-center gap-2 text-xs font-mono text-alpha/70">
            <span>LOG_ID: {log.id}</span>
            <span>//</span>
            <span>CATEGORY: {log.category.toUpperCase()}</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-display font-bold text-foreground">
            {log.title}
          </h1>
          {log.subtitle && (
            <p className="text-xl text-muted-foreground font-light italic">
              "{log.subtitle}"
            </p>
          )}
        </div>

        {/* Content Viewer */}
        <article className="prose prose-invert prose-p:font-sans prose-headings:font-display prose-code:font-mono prose-code:text-alpha prose-code:bg-alpha/10 prose-code:px-1 prose-code:rounded max-w-none">
          <ReactMarkdown
            components={{
              h1: ({node, ...props}) => <h1 className="text-3xl font-bold mt-12 mb-6 text-foreground border-l-4 border-alpha pl-4" {...props} />,
              h2: ({node, ...props}) => <h2 className="text-2xl font-semibold mt-10 mb-4 text-alpha/90" {...props} />,
              h3: ({node, ...props}) => <h3 className="text-xl font-medium mt-8 mb-3 text-foreground" {...props} />,
              p: ({node, ...props}) => <p className="leading-7 text-muted-foreground mb-4" {...props} />,
              ul: ({node, ...props}) => <ul className="list-disc pl-6 space-y-2 mb-4 text-muted-foreground" {...props} />,
              blockquote: ({node, ...props}) => <blockquote className="border-l-2 border-alpha/30 pl-4 italic my-6 text-gray-400" {...props} />,
              hr: ({node, ...props}) => <hr className="border-border my-8" {...props} />,
            }}
          >
            {log.content}
          </ReactMarkdown>
        </article>

        {/* Navigation Footer */}
        <div className="grid grid-cols-2 gap-4 pt-12 border-t border-border mt-12">
          {prevLog ? (
            <button 
              onClick={() => setLocation(`/logs/${prevLog.id}`)}
              className="text-left p-4 rounded border border-border hover:bg-white/5 transition-colors"
            >
              <div className="text-xs text-muted-foreground font-mono mb-1">PREVIOUS</div>
              <div className="font-display">{prevLog.title}</div>
            </button>
          ) : <div />}
          
          {nextLog ? (
            <button 
              onClick={() => setLocation(`/logs/${nextLog.id}`)}
              className="text-right p-4 rounded border border-border hover:bg-white/5 transition-colors"
            >
              <div className="text-xs text-muted-foreground font-mono mb-1">NEXT</div>
              <div className="font-display">{nextLog.title}</div>
            </button>
          ) : <div />}
        </div>

      </div>
    </Shell>
  );
}
