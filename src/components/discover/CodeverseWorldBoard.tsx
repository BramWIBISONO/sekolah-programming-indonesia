import { ArrowRight, Bot, Flag } from 'lucide-react';
import { initialFrame, type Frame, type World } from './codeverseWorlds';

export function CodeverseWorldBoard({ world, frame = initialFrame(), preview = false }: { world: World; frame?: Frame; preview?: boolean }) {
  return (
    <div className={`grid gap-1 rounded-xl p-2 ${preview ? '' : 'sm:gap-2 sm:p-3'}`} style={{ backgroundColor: world.color, gridTemplateColumns: `repeat(${world.map[0].length},minmax(0,1fr))` }}
      aria-hidden={preview || undefined} role={preview ? undefined : 'img'} aria-label={`Peta ${world.name}. Robot di baris ${frame.y + 1}, kolom ${frame.x + 1}, menghadap ${['kanan', 'bawah', 'kiri', 'atas'][frame.direction]}. Target tercapai ${frame.collected.length}.`}>
      {world.map.flatMap((row, y) => [...row].map((tile, x) => (
        <div key={`${x},${y}`} className={`relative grid aspect-square place-items-center overflow-hidden rounded-[18%] ${preview ? 'text-[clamp(8px,2.5cqw,14px)]' : 'text-lg sm:text-3xl'}`}
          style={{ backgroundColor: tile === '#' ? '#0f172a' : tile === '~' ? '#172554' : world.sky, boxShadow: 'inset 0 -2px 0 rgb(15 23 42 / 12%)' }}>
          {tile === '~' && <span aria-hidden="true" className="text-white">≈</span>}
          {tile === '*' && !frame.collected.includes(`${x},${y}`) && <span aria-hidden="true">{world.icon}</span>}
          {tile === 's' && <span aria-hidden="true">{frame.powered ? '🟢' : '🔘'}</span>}
          {tile === 'd' && <span aria-hidden="true">{frame.powered ? '🟩' : '🔒'}</span>}
          {tile === 'G' && <Flag className="size-1/2" aria-hidden="true" />}
          {x === frame.x && y === frame.y && (
            <span aria-hidden="true" className="absolute grid size-[80%] place-items-center rounded-md bg-yellow-300 text-[#041A5A] shadow-lg">
              <Bot className="size-3/5" />
              <ArrowRight className="absolute right-0 top-0 size-1/3" style={{ transform: `rotate(${frame.direction * 90}deg)` }} />
            </span>
          )}
        </div>
      )))}
    </div>
  );
}

