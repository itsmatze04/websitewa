import { PrivacyLevel } from '../types';
const style = { gruen: 'bg-emerald-100 text-emerald-800', gelb: 'bg-amber-100 text-amber-800', rot: 'bg-rose-100 text-rose-800' };
export function PrivacyBadge({ level }: { level: PrivacyLevel }) {
  return <span className={`rounded-full px-2 py-1 text-xs font-semibold ${style[level]}`}>Datenschutz: {level}</span>;
}
