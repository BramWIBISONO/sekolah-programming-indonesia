export const worlds = [
  { id: 'pixel-dungeon', name: 'Pixel Dungeon', category: 'Logika', action: 'Ambil rune', skill: 'Urutan dan kunci', goal: 'Ambil rune sebelum memasuki pintu keluar.', color: '#592bb4', sky: '#c4a7ff', icon: '🔮', map: ['S..##', '##*##', '...##', '.###.', '....G'] },
  { id: 'neon-drift', name: 'Neon Drift', category: 'Simulasi', action: 'Catat checkpoint', skill: 'Tikungan dan rute', goal: 'Lewati dua checkpoint sebelum mencapai garis akhir.', color: '#075985', sky: '#67e8f9', icon: '🏁', map: ['S.*..', '###.#', '...*#', '.####', '....G'] },
  { id: 'monster-lab', name: 'Monster Lab', category: 'Data & AI', action: 'Amati sampel', skill: 'Pengumpulan data', goal: 'Rekam kedua sampel organisme untuk melengkapi pengamatan laboratorium.', color: '#166534', sky: '#a7f3d0', icon: '🦠', map: ['S..*.', '.###.', '.#G#.', '.#.#*', '.....'] },
  { id: 'circuit-city', name: 'Circuit City', category: 'Simulasi', action: 'Sambungkan daya', skill: 'Perubahan keadaan', goal: 'Nyalakan sakelar sebelum melewati gerbang dan sambungkan stasiun daya.', color: '#854d0e', sky: '#fde68a', icon: '💡', map: ['S.s##', '##d##', '...*.', '.###.', '....G'] },
  { id: 'escape-the-lab', name: 'Escape the Lab', category: 'Logika', action: 'Ambil kartu akses', skill: 'Kondisi dan debugging', goal: 'Ambil kartu akses dan aktifkan sakelar sebelum menuju pintu keluar.', color: '#86198f', sky: '#f5b5fa', icon: '🔑', map: ['S..s#', '.##d#', '*#..#', '.#.##', '...G#'] },
  { id: 'aquaquest', name: 'AquaQuest', category: 'Simulasi', action: 'Angkat sampah', skill: 'Lompatan dan rute', goal: 'Lompati arus deras dan angkat sampah sebelum kembali ke dermaga.', color: '#115e59', sky: '#99f6e4', icon: '♻️', map: ['S~*..', '###~#', '#..*#', '#.###', '#...G'] },
  { id: 'factory-frenzy', name: 'Factory Frenzy', category: 'Simulasi', action: 'Pindai paket', skill: 'Pola dan pengulangan', goal: 'Pindai paket di setiap ujung konveyor. Cari gerakan yang bisa diulang.', color: '#9a3412', sky: '#fed7aa', icon: '📦', map: ['S..*.', '####.', '.*...', '.####', '....G'] },
  { id: 'pixel-architect', name: 'Pixel Architect', category: 'Kreasi', action: 'Pasang ubin', skill: 'Pola konstruksi', goal: 'Pasang ubin pada semua titik cetak biru dan capai pos inspeksi.', color: '#3730a3', sky: '#c7d2fe', icon: '🧩', map: ['S*.*.', '.###.', '.*.*.', '.####', '....G'] },
  { id: 'rhythm-coder', name: 'Rhythm Coder', category: 'Kreasi', action: 'Mainkan nada', skill: 'Urutan dan pola aksi', goal: 'Aktifkan setiap pad nada sambil melompati jeda pada jalur panggung.', color: '#9d174d', sky: '#fbcfe8', icon: '🎵', map: ['S.*~.', '####*', '.~*..', '.####', '....G'] },
  { id: 'battle-bots', name: 'Battle Bots Arena', category: 'Logika', action: 'Tandai beacon', skill: 'Strategi dan kondisi', goal: 'Aktifkan sakelar arena, tandai kedua beacon, dan capai portal.', color: '#1e3a8a', sky: '#a5d8ff', icon: '🎯', map: ['S.s.*', '.###.', '.dG#.', '.###.', '.*...'] },
] as const;

type Definition = typeof worlds[number];
export type World = Omit<Definition, 'map'> & { map: readonly string[]; ordered?: boolean };

// S start, G goal, * mission object, s switch, d door, ~ jump, # solid.
const routes: Record<World['id'], [string[], string[]]> = {
  'pixel-dungeon': [['S.*G'], ['S.*##', '##.##', '*...*', '.###.', '...G.']],
  'neon-drift': [['S.*.', '###G'], ['S.*..', '####.', '*...*', '.####', '....G']],
  'monster-lab': [['S..', '#*G'], ['S..*.', '.###.', '*#G#*', '.#.#.', '.....']],
  'circuit-city': [['Ssd*G'], ['Ss..#', '###d#', '*...*', '.###.', '...G.']],
  'escape-the-lab': [['S*.', '##s', 'G.d'], ['S..*#', '.##.#', '*#.s#', '.#d##', '...G#']],
  aquaquest: [['S~*G'], ['S~*..', '###~#', '*..*#', '~####', '....G']],
  'factory-frenzy': [['S.*G'], ['S.*..', '####.', '*..*.', '.####', '.*..G']],
  'pixel-architect': [['S*.', '##G'], ['S*.*.', '.###.', '.*.*.', '.###.', '.*..G']],
  'rhythm-coder': [['S*~G'], ['S*~.*', '####.', '*.~.*', '.####', '.*..G']],
  'battle-bots': [['Ss.', '##d', 'G*.'], ['Ss..*', '.###.', '.*dG.', '.###.', '*....']],
};
export const stageNames = ['Orientasi', 'Misi utama', 'Tantangan lanjutan'];
export const fieldNotes: Record<World['id'],string> = {
  'neon-drift':'Lintasi bendera secara berurutan. Checkpoint tercatat begitu roda melewatinya.',
  'monster-lab':'Hentikan rover tepat di atas organisme sebelum merekam sampelnya.',
  'circuit-city':'Aktifkan sakelar kuning untuk membuka gerbang dan memberi daya ke LED.',
  'escape-the-lab':'Kumpulkan semua kartu akses sebelum mengaktifkan sakelar pintu.',
  'aquaquest':'Lompati aliran air dan ambil benda yang tertinggal di tepian.',
  'factory-frenzy':'Pemindai membaca paket otomatis saat robot melewati konveyor.',
  'pixel-architect':'Temukan setiap titik cetak biru lalu gunakan Pasang ubin.',
  'rhythm-coder':'Mainkan pad sesuai nomor partitur, lalu berhenti di ujung panggung.',
  'battle-bots':'Hidupkan pemancar sebelum menandai beacon arena.',
  'pixel-dungeon':'Telusuri lorong batu, ambil setiap rune, lalu cari portal.',
};
export function missionFor(world: World, stage: number): World {
  const [training, expert] = routes[world.id];
  return { ...world, map: [training, world.map, expert][stage], ordered: ['rhythm-coder', 'neon-drift'].includes(world.id) };
}
export function targetSequence(world: World) {
  // The return lane on odd pairs of rows runs in the opposite direction.
  return world.map.flatMap((row, y) => {
    const points = [...row].flatMap((tile, x) => tile === '*' ? [`${x},${y}`] : []);
    return Math.floor(y / 2) % 2 ? points.reverse() : points;
  });
}
export const actions = { maju: 'Maju', kiri: 'Putar kiri', kanan: 'Putar kanan', lompat: 'Lompat', aksi: 'Interaksi', ulang: 'Ulangi maju 2×', jika: 'Jika aman: maju' };
export type Action = keyof typeof actions;
const python: Record<Action, string> = {
  maju: 'move()', kiri: 'turn_left()', kanan: 'turn_right()', lompat: 'jump()', aksi: 'interact()',
  ulang: 'for _ in range(2):\n    move()', jika: 'if path_clear():\n    move()',
};
export const maxProgram = 48;

export function toPython(program: Action[]) {
  return program.map(action => python[action]).join('\n');
}

export function parsePython(source: string): Action[] {
  if (source.length > 2400) throw new Error('Kode terlalu panjang.');
  const lines = source.replace(/\r/g, '').split('\n').filter(line => line.trim() && !line.trimStart().startsWith('#'));
  const program: Action[] = [];
  for (let index = 0; index < lines.length; index++) {
    const line = lines[index].trimEnd();
    const command = (Object.keys(python) as Action[]).find(action => python[action] === line);
    if (command) program.push(command);
    else if ((line === 'for _ in range(2):' || line === 'if path_clear():') && lines[index + 1]?.trimEnd() === '    move()') {
      program.push(line.startsWith('for') ? 'ulang' : 'jika');
      index++;
    } else throw new Error('Periksa instruksi atau indentasi. Gunakan perintah yang tersedia di editor.');
    if (program.length > maxProgram) throw new Error(`Maksimal ${maxProgram} blok.`);
  }
  if (!program.length) throw new Error('Susun setidaknya satu instruksi.');
  return program;
}

export type Frame = { x: number; y: number; direction: number; collected: string[]; powered: boolean; status?: 'win' | 'error'; message?: string };
const vectors = [[1, 0], [0, 1], [-1, 0], [0, -1]];
export const initialFrame = (): Frame => ({ x: 0, y: 0, direction: 0, collected: [], powered: false });

export function simulateWorld(world: World, program: Action[]): Frame[] {
  const frames = [initialFrame()];
  if (program.length > maxProgram) return [{ ...frames[0], status: 'error', message: 'Program melebihi batas blok.' }];
  const required = world.map.join('').split('*').length - 1;
  for (const command of program) {
    const repetitions = command === 'ulang' ? 2 : 1;
    for (let repetition = 0; repetition < repetitions; repetition++) {
      const current = frames[frames.length - 1];
      const next = { ...current };
      if (command === 'kiri' || command === 'kanan') next.direction = (current.direction + (command === 'kiri' ? 3 : 1)) % 4;
      else if (command === 'aksi') {
        const tile = world.map[current.y][current.x];
        const key = `${current.x},${current.y}`;
        if (tile === 's' && world.id==='escape-the-lab' && current.collected.length<required) {
          next.status='error'; next.message='Pintu terkunci. Ambil semua kartu akses dahulu.';
        } else if (tile === 's') next.powered = true;
        else if(tile==='*' && ['circuit-city','battle-bots'].includes(world.id) && !current.powered) {
          next.status='error'; next.message='Daya belum aktif. Gunakan interaksi pada sakelar.';
        }
        else if (tile === '*' && !current.collected.includes(key)) {
          if (world.ordered && key !== targetSequence(world)[current.collected.length]) {
            next.status = 'error';
            next.message = 'Ikuti nomor target dari yang terkecil.';
          } else next.collected = [...current.collected, key];
        }
        else { next.status = 'error'; next.message = 'Gunakan interaksi di atas target atau sakelar.'; }
      } else {
        const distance = command === 'lompat' ? 2 : 1;
        const [dx, dy] = vectors[current.direction];
        const x = current.x + dx * distance;
        const y = current.y + dy * distance;
        const tile = world.map[y]?.[x];
        const middle = world.map[current.y + dy]?.[current.x + dx];
        const blocked = !tile || tile === '#' || tile === '~' || (tile === 'd' && !current.powered)
          || (distance === 2 && (middle === '#' || (middle === 'd' && !current.powered)));
        if (!blocked) {
          next.x = x; next.y = y;
          const key=`${x},${y}`;
          if(tile==='*' && !current.collected.includes(key) && (world.id==='factory-frenzy' ||
            (world.id==='neon-drift' && key===targetSequence(world)[current.collected.length]))) {
            next.collected=[...current.collected,key];
          }
        }
        else if (command !== 'jika') { next.status = 'error'; next.message = 'Jalur terhalang. Periksa arah, jarak lompatan, atau sakelar.'; }
      }
      frames.push(next);
      if (next.status === 'error') return frames;
    }
  }
  const end = frames[frames.length - 1];
  const won = world.map[end.y][end.x] === 'G' && end.collected.length === required && (!world.map.join('').includes('s') || end.powered);
  end.status = won ? 'win' : 'error';
  end.message = won ? 'Misi selesai! Apa yang bisa kamu ulangi atau sederhanakan dari programmu?'
    : 'Program selesai. Selesaikan semua target, lalu berhenti di portal.';
  return frames;
}

