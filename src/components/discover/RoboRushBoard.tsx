import { Bot, Flag, Gem } from 'lucide-react';
import { start, type Frame } from './roboRushEngine';

export function RoboRushBoard({ name, map, frame = start() }: { name: string; map: string; frame?: Frame }) {
  const tiles = [...map];
  const tileLabel = { '.': 'pijakan', '~': 'jurang', '*': 'kristal' };
  const description = tiles.map(tile => tileLabel[tile as keyof typeof tileLabel]).join(', ');
  return (
    <div role="img" aria-label={`${name}. Robot di petak ${frame.position + 1}. Peta: ${description}.`}
      className="relative isolate overflow-hidden rounded-2xl border border-sky-300/30 bg-gradient-to-b from-[#11174c] via-[#2354a0] to-[#088b9a] px-3 pb-7 pt-16 sm:px-6">
      <span aria-hidden="true" className="absolute right-[12%] top-5 -z-10 size-16 rounded-full bg-[#b0ecff] shadow-[0_0_44px_#67e8f9]" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-6 -z-10 h-28 bg-[#211e5a]/65 [clip-path:polygon(0_100%,15%_28%,27%_62%,47%_0,67%_76%,84%_38%,100%_100%)]" />
      <div className="relative grid gap-px" style={{ gridTemplateColumns: `repeat(${tiles.length},minmax(0,1fr))` }}>
        {tiles.map((tile, index) => (
          <div key={index} className="relative flex h-24 items-end justify-center pb-7">
            {tile === '*' && !frame.gems.includes(index) && <Gem className="absolute top-0 size-5 text-yellow-300 sm:size-7" />}
            {index === map.length - 1 && <Flag className="absolute top-0 size-5 text-white sm:size-7" />}
            {tile !== '~' && <span className="absolute inset-x-0 bottom-0 h-7 rounded-sm border-t-4 border-teal-300 bg-slate-900" />}
          </div>
        ))}
        <div className="absolute bottom-7 flex justify-center motion-safe:transition-[left] motion-safe:duration-200"
          style={{ left: `${100 * frame.position / tiles.length}%`, width: `${100 / tiles.length}%` }}>
          <Bot className="w-full max-w-10 rounded-lg bg-yellow-300 p-1 text-[#041A5A] shadow-[0_0_16px_#fde047]" />
        </div>
      </div>
    </div>
  );
}
