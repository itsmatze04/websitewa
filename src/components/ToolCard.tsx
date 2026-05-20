import { Tool } from '../types';
import { PrivacyBadge } from './PrivacyBadge';

export function ToolCard({ tool }: { tool: Tool }) {
  return <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
    <div className="flex items-center justify-between gap-3"><h3 className="text-lg font-bold">{tool.name}</h3><PrivacyBadge level={tool.privacy} /></div>
    <p className="text-sm text-slate-500">{tool.provider}</p>
    <p className="mt-3 text-sm text-slate-700">{tool.shortDescription}</p>
    <p className="mt-2 text-sm"><span className="font-semibold">WiWi-Beispiel:</span> {tool.useCaseWiwi}</p>
    <p className="mt-2 text-sm"><span className="font-semibold">Stärken:</span> {tool.strengths.join(' · ')}</p>
    <p className="mt-2 text-sm"><span className="font-semibold">Grenzen:</span> {tool.limits.join(' · ')}</p>
    <p className="mt-2 text-sm"><span className="font-semibold">Kosten:</span> {tool.costModel}</p>
    <p className="mt-2 text-sm"><span className="font-semibold">Datenschutzhinweis:</span> {tool.privacyReason}</p>
    <p className="mt-2 text-sm"><span className="font-semibold">Empfehlung:</span> {tool.recommendation}</p>
    <a href={tool.url} target="_blank" rel="noreferrer" className="mt-4 inline-block rounded-lg bg-blue-700 px-3 py-2 text-sm font-medium text-white">Zum Tool</a>
  </article>;
}
