import { useMemo, useState } from 'react';
import { AllInOneToggle } from './components/AllInOneToggle';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { PhaseSelector } from './components/PhaseSelector';
import { SearchAndFilter } from './components/SearchAndFilter';
import { ToolCard } from './components/ToolCard';
import { filterTags, phases, tools } from './toolsData';
import { ToolTag } from './types';

export default function App() {
  const [phase, setPhase] = useState(1);
  const [allInOne, setAllInOne] = useState(false);
  const [search, setSearch] = useState('');
  const [activeTags, setActiveTags] = useState<ToolTag[]>([]);

  const filteredTools = useMemo(() => {
    let result = tools.filter((t) => (allInOne ? t.allInOne : t.phases.includes(phase)));
    if (activeTags.length) result = result.filter((t) => activeTags.every((tag) => t.tags.includes(tag)));
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter((t) =>
        [t.name, t.shortDescription, ...t.tags, ...t.phases.map((p) => phases[p - 1])].join(' ').toLowerCase().includes(q)
      );
    }
    return result;
  }, [allInOne, phase, activeTags, search]);

  const toggleTag = (tag: ToolTag) => setActiveTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]));
  const reset = () => { setSearch(''); setActiveTags([]); };

  return <div className="mx-auto max-w-7xl space-y-5 p-4 md:p-8">
    <Header />
    <div className="flex justify-end"><AllInOneToggle enabled={allInOne} onToggle={() => setAllInOne((v) => !v)} /></div>
    {!allInOne && <PhaseSelector phases={phases} selected={phase} onSelect={setPhase} />}
    <SearchAndFilter search={search} setSearch={setSearch} tags={filterTags} activeTags={activeTags} toggleTag={toggleTag} reset={reset} count={filteredTools.length} />
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{filteredTools.map((tool) => <ToolCard key={tool.id} tool={tool} />)}</section>
    <Footer />
  </div>;
}
