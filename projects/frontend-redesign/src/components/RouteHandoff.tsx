import { Link } from 'react-router-dom';
import { ArrowLeft, PlugZap } from 'lucide-react';

interface RouteHandoffProps {
  routeLabel: string;
  title: string;
  description: string;
}

export function RouteHandoff({ routeLabel, title, description }: RouteHandoffProps) {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-4xl flex-col items-start justify-center px-4 py-20 sm:px-6">
      <div className="inline-flex items-center gap-2 rounded-full border border-[#00ff5f]/40 bg-[#00ff5f]/10 px-3.5 py-1 font-mono text-xs text-[#00ff5f]">
        <PlugZap className="h-3.5 w-3.5" />
        INTEGRATION SHELL · {routeLabel}
      </div>
      <h1 className="mt-5 font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight text-[#f4f7f5] sm:text-5xl">
        {title}
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#8c9a92]">{description}</p>
      <div className="mt-6 rounded-lg border border-[#1f2722] bg-[#0a0c0b] p-4 font-mono text-xs text-[#8c9a92]">
        No duplicate auth, database, or challenge API is created here. During integration, this
        route mounts the existing component from <span className="text-[#00ff5f]">d:/ctfvig/src/pages</span>.
      </div>
      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#00ff5f] px-6 py-3 font-mono text-xs font-bold uppercase tracking-wider text-[#050605] transition-transform hover:-translate-y-0.5"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Arena Landing
      </Link>
    </section>
  );
}
