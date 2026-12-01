import type { ReactNode } from 'react';
import type { World } from './codeverseWorlds';

const coverArt:Record<Exclude<World['id'],'circuit-city'>,{background:string;drawing:ReactNode}>={
  'neon-drift':{background:'#192f40',drawing:<>
    <path d="M-20 119H64Q86 119 86 98V53Q86 34 108 34H168Q187 34 187 58V73Q187 90 205 91H260" fill="none" stroke="#edf0ed" strokeWidth="33"/>
    <path d="M-20 119H64Q86 119 86 98V53Q86 34 108 34H168Q187 34 187 58V73Q187 90 205 91H260" fill="none" stroke="#4c5c6b" strokeWidth="27"/>
    <path d="M-20 119H64Q86 119 86 98V53Q86 34 108 34H168Q187 34 187 58V73Q187 90 205 91H260" fill="none" stroke="white" strokeDasharray="11 8" strokeWidth="2"/>
    <g transform="translate(107 25)"><rect x="1" y="-2" width="24" height="22" rx="5" fill="#101d2a"/><rect width="31" height="17" rx="6" fill="#1870ff"/><rect x="11" y="2" width="8" height="13" rx="3" fill="#102644"/><path d="M26 3v11" stroke="#ffc928" strokeWidth="3"/></g>
  </>},
  'pixel-dungeon':{background:'#352c46',drawing:<>
    <path d="M0 111 74 79 116 97 176 60 251 94v45H0" fill="#716780"/>
    {[32,150].map(x=><g key={x} fill="#a49aae"><path d={`M${x} 105V40h10v9h9v-9h10v9h9v-9h10v65z`}/><rect x={x+17} y="63" width="10" height="19" rx="4" fill="#41354d"/></g>)}
    <path d="M77 100V64q31-48 62 0v36" fill="#655a76"/><path d="M91 99V69q17-30 34 0v30" fill="#2c2635"/>
    <path d="m111 60 12 16-12 18-12-18z" fill="#ffc928" stroke="#fff2ad"/>
  </>},
  'monster-lab':{background:'#d6ede5',drawing:<>
    <ellipse cx="113" cy="103" rx="67" ry="16" fill="#74aba0"/><ellipse cx="113" cy="97" rx="61" ry="13" fill="#fff"/>
    <path d="m75 55 6-34 18 25m22-2 23-25 1 39" fill="#ffc928" stroke="#315c65" strokeWidth="2"/>
    <path d="M64 86q-2-46 45-44 47-3 50 45-3 17-46 17-42 0-49-18" fill="#469e88"/>
    {[91,126].map(x=><g key={x}><ellipse cx={x} cy="66" rx="10" ry="13" fill="#fff"/><circle cx={x+2} cy="68" r="5" fill="#243746"/></g>)}
    {[87,102,134].map(x=><circle key={x} cx={x} cy={84+x%5} r="3" fill="#ffe49b"/>)}
    <path d="M184 42h17l-2 48q-6 15-13 0z" fill="#fff" stroke="#679a9d" strokeWidth="2"/><path d="M186 69h13l-1 20q-6 11-11 0z" fill="#72bcd1"/>
  </>},
  'escape-the-lab':{background:'#202e43',drawing:<><rect x="20" y="21" width="200" height="87" rx="9" fill="#465773" stroke="#8596a9"/>{[0,1,2,3,4].map(i=><g key={i} transform={`translate(${44+i*38},0)`}><circle cy="47" r="11" fill={[0,1,3].includes(i)?'#ffc928':'#25394a'} stroke="#97acbc" strokeWidth="3"/><rect x="-9" y="69" width="18" height="23" rx="3" fill="#18283a"/><path d={i%2?'m0 82 4-11':'m0 82 -4 5'} stroke="white" strokeWidth="5" strokeLinecap="round"/></g>)}</>},
  aquaquest:{background:'#d4eef1',drawing:<>
    {[{x:33,h:55,y:57},{x:137,h:85,y:27}].map(({x,y,h},i)=><g key={x}><path d={`M${x} ${y}v${h}h67v-${h}`} fill="#eefbff" stroke="#376780" strokeWidth="4"/><path d={`M${x+3} ${y+h/2}q14-7 30 0t31 0v${h/2-2}h-61z`} fill="#48a5d1"/>{[0,1,2].map(t=><path key={t} d={`M${x+54} ${y+13+t*12}h12`} stroke="#254958" strokeWidth="2"/>)}<text x={x+24} y={y+h-9} fontSize="19" fill="#123e57" fontWeight="800">{i?'B':'A'}</text></g>)}
    <path d="M65 44V18h101v14" fill="none" stroke="#598da3" strokeWidth="7" strokeLinejoin="round"/>
  </>},
  'factory-frenzy':{background:'#f0e7d9',drawing:<>
    <rect x="8" y="83" width="224" height="29" rx="15" fill="#263b51"/>{Array.from({length:10},(_,i)=><circle key={i} cx={24+i*21} cy="97" r="7" fill="#94a5b3"/>)}
    {[32,103].map((x,i)=><g key={x}><path d={`M${x} 46l16-10h41l-16 10z`} fill="#ebc086"/><rect x={x} y="46" width="42" height="34" fill="#c98d52"/><path d={`M${x+42} 46l15-10v35l-15 9z`} fill="#a46f42"/><rect x={x+17} y="46" width="7" height="34" fill="#ffc928"/>{i===1&&<rect x={x+4} y="60" width="11" height="8" fill="#fff"/>}</g>)}
    <path d="M194 80V27h-22" stroke="#456279" fill="none" strokeWidth="10"/><path d="m169 36-13 28" stroke="#1870ff" strokeDasharray="4 3" strokeWidth="3"/>
  </>},
  'pixel-architect':{background:'#e2eef7',drawing:<>
    <path d="m9 101 146-46 78 28-146 44z" fill="#9bb8c7"/>
    {[{x:41,y:80,h:2},{x:89,y:68,h:3},{x:140,y:55,h:1}].map(({x,y,h})=><g key={x}>{Array.from({length:h},(_,i)=><g key={i} transform={`translate(${x} ${y-i*17})`}><path d="m0 0 26 8v17L0 17z" fill="#5285ac"/><path d="m26 8 17-6v17l-17 6z" fill="#315f84"/><path d="m0 0 18-6 25 8-17 6z" fill="#9cbfdb"/><path d="m5 6 6 2v6l-6-2z" fill="#ffd466"/></g>)}</g>)}
  </>},
  'rhythm-coder':{background:'#332c47',drawing:<><rect x="15" y="24" width="210" height="87" rx="12" fill="#20202f"/>{[0,1,2,3].map((n)=><g key={n}><rect x={28+n*47} y="50" width="40" height="44" rx="6" fill={['#5f96dc','#54aaa4','#e3a061','#ac8abe'][n]}/><text x={48+n*47} y="77" fill="#172338" fontSize="14" textAnchor="middle" fontWeight="800">{['Do','Re','Mi','Sol'][n]}</text></g>)}{[0,1,2,3,4,5].map(n=><circle key={n} cx={32+n*14} cy="37" r="3" fill={n<3?'#ffc928':'#68717f'}/>)}</>},
  'battle-bots':{background:'#253c49',drawing:<><path d="m10 101 103-69 116 45-92 47z" fill="#496975"/><g stroke="#ffce4b" strokeWidth="2" strokeDasharray="4 3"><path d="m57 93 30-59m-30 59 88-69m16 58-16-58m16 58 43-41"/></g>{[[57,93],[161,82]].map(([x,y])=><g key={x}><path d={`m${x-12} ${y} 12-40 12 40z`} fill="#b1c5d2"/><circle cx={x} cy={y-39} r="5" fill="#ffc928"/></g>)}{[[87,34],[145,24],[204,41]].map(([x,y],i)=><g key={x}><circle cx={x} cy={y} r="9" fill="#ffc928"/><text x={x} y={y+4} fontSize="12" fontWeight="800" fill="#223945" textAnchor="middle">{i+1}</text></g>)}</>}
};

export function WorldCover({ world }: { world: World }) {
  if (world.id === 'circuit-city') return (
    <div className="relative flex h-36 items-center justify-center overflow-hidden rounded-2xl bg-[#F4F8FF] p-3" aria-hidden="true">
      <svg viewBox="0 0 240 130" className="h-full w-full" fill="none">
        <rect x="32" y="19" width="176" height="92" rx="9" fill="white" stroke="#DCE7FB" strokeWidth="3" />
        <path d="M43 31h154M43 99h154" stroke="#1870FF" strokeWidth="2" opacity=".5" />
        {Array.from({ length: 11 }, (_, i) => <g key={i} fill="#B6C9EB">{[45, 53, 61, 75, 83, 91].map(y => <circle key={y} cx={55 + i * 13} cy={y} r="2" />)}</g>)}
        <path d="M67 46V12h82v35M172 84v30H91V83" stroke="#1870FF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M112 75V58m16 17V58" stroke="#64748B" strokeWidth="3" />
        <path d="M109 57c0-17 22-17 22 0v5h-22z" fill="#FFC928" stroke="#041A5A" strokeWidth="2" />
        <rect x="151" y="63" width="31" height="13" rx="5" fill="#EAF1FF" stroke="#041A5A" strokeWidth="2" />
        <path d="M159 64v11m7-11v11m7-11v11" stroke="#1870FF" strokeWidth="2" />
        <circle cx="120" cy="46" r="22" fill="#FFC928" opacity=".18" />
      </svg>
    </div>
  );
  const {background,drawing}=coverArt[world.id];
  return <div aria-hidden="true" className="flex h-36 items-center justify-center overflow-hidden rounded-2xl" style={{background}}>
    <svg viewBox="0 0 240 130" className="h-full w-full">{drawing}</svg>
  </div>;
}
