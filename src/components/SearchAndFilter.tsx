import { ToolTag } from '../types';

interface Props { search: string; setSearch: (v:string)=>void; tags: readonly ToolTag[]; activeTags: ToolTag[]; toggleTag:(t:ToolTag)=>void; reset:()=>void; count:number }
export function SearchAndFilter({ search, setSearch, tags, activeTags, toggleTag, reset, count }: Props) {
  return <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4">
    <input value={search} onChange={(e)=>setSearch(e.target.value)} placeholder="Suche nach Tool, Phase oder Tag…" className="w-full rounded-lg border border-slate-300 px-3 py-2" />
    <div className="flex flex-wrap gap-2">{tags.map((tag)=><button key={tag} onClick={()=>toggleTag(tag)} className={`rounded-full border px-3 py-1 text-xs ${activeTags.includes(tag)?'border-blue-600 bg-blue-100 text-blue-900':'border-slate-300 bg-white text-slate-700'}`}>{tag}</button>)}</div>
    <div className="flex items-center justify-between"><span className="text-sm text-slate-600">{count} Ergebnis(se)</span><button onClick={reset} className="text-sm font-medium text-blue-700">Filter zurücksetzen</button></div>
  </section>;
}
