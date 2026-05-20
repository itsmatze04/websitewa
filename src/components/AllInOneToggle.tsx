interface Props { enabled: boolean; onToggle: () => void; }
export function AllInOneToggle({ enabled, onToggle }: Props) {
  return <button onClick={onToggle} className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold hover:bg-slate-100">{enabled ? 'Phasenmodus anzeigen' : 'All-in-One-Tools anzeigen'}</button>;
}
