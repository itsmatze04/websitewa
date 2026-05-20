interface Props { phases: string[]; selected: number; onSelect: (idx: number) => void; }
export function PhaseSelector({ phases, selected, onSelect }: Props) {
  return <div className="grid gap-2 md:grid-cols-2 lg:grid-cols-4">{phases.map((p,i)=><button key={p} onClick={()=>onSelect(i+1)} className={`rounded-xl border px-3 py-2 text-left text-sm ${selected===i+1?'border-blue-600 bg-blue-50 text-blue-900':'border-slate-200 bg-white text-slate-700'}`}>{i+1}. {p}</button>)}</div>;
}
