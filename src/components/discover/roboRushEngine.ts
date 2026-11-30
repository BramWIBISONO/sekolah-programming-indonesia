export const levels = [
  ['Dermaga', '...'], ['Jembatan', '.~.'], ['Tambang', '.*.'],
  ['Jurang kembar', '.~.~.'], ['Stasiun kristal', '.~*.*.'],
  ['Jalur ekspres', '.......'], ['Pulau kembar', '.~.~.~.'],
  ['Rel kristal', '..*..*.'], ['Lintasan orbit', '.~..~..~.'], ['Portal utara', '.~*..~*..'],
] as const;
export const levelLessons = [
  'Setiap blok mengubah posisi robot. Urutan blok menentukan posisi berikutnya.',
  'Lompat bergerak dua petak. Robot bisa melewati jurang jika petak pendaratannya aman.',
  'Ambil mengubah keadaan permainan hanya saat robot berada di petak kristal.',
  'Pola celah yang berulang dapat diatasi dengan mengulang langkah yang sama.',
  'Pecah misi menjadi tujuan kecil: capai setiap kristal, ambil, lalu menuju portal.',
  'Hitung jarak lompatan. Blok ulang menjalankan aksi sebelumnya dua kali lagi.',
  'Satu pola lompatan dapat digunakan untuk melintasi beberapa jurang yang berjarak sama.',
  'Ulangi gerakan yang sama di antara kristal dan berhenti untuk mengambil masing-masing.',
  'Gunakan urutan berbeda saat jarak antarcela berubah. Periksa petak pendaratan setiap kali.',
  'Gabungkan lompatan, perpindahan, dan pengambilan kristal dalam satu urutan.',
];
export const maxBlocks = 40;
export const commands = { maju: 'Maju', lompat: 'Lompat', ambil: 'Ambil', ulang: 'Ulangi 2×' };
export type Command = keyof typeof commands;
export type Frame = { position: number; gems: number[]; feedback: string; won?: boolean; blockIndex?: number };
export const start = (): Frame => ({ position: 0, gems: [], feedback: '' });

const pythonCalls = { maju: 'move_forward()', lompat: 'jump()', ambil: 'collect()' };

export function pythonExample(program: Command[]): string {
  let previous: keyof typeof pythonCalls | undefined;
  return program.map(block => {
    if (block === 'ulang') {
      return previous ? `for _ in range(2):\n    ${pythonCalls[previous]}` : '# Letakkan aksi sebelum blok ulang.';
    }
    previous = block;
    return pythonCalls[block];
  }).join('\n');
}

export function simulate(map: string, program: Command[]) {
  const frames = [start()];
  if (program.length > maxBlocks) return [{ ...start(), won: false, feedback: `Program maksimal ${maxBlocks} blok.` }];
  let previous: Exclude<Command, 'ulang'> | undefined;
  for (const [blockIndex, block] of program.entries()) {
    const action = block === 'ulang' ? previous : block;
    const count = block === 'ulang' ? 2 : 1;
    for (let repetition = 0; repetition < count; repetition++) {
      const last = frames[frames.length - 1];
      const next = { ...last, blockIndex };
      if (!action) next.feedback = 'Letakkan satu langkah sebelum blok ulang.';
      else if (action === 'ambil') {
        if (map[last.position] !== '*' || last.gems.includes(last.position)) next.feedback = 'Ambil kristal saat robot berada tepat di atasnya.';
        else next.gems = [...last.gems, last.position];
      } else {
        next.position += action === 'lompat' ? 2 : 1;
        if (next.position >= map.length || map[next.position] === '~') {
          next.position = last.position;
          next.feedback = 'Tujuan langkah ini di luar pijakan. Periksa jaraknya.';
        }
      }
      frames.push(next);
      if (next.feedback) break;
    }
    if (frames.at(-1)?.feedback) break;
    previous = action;
  }
  const end = frames[frames.length - 1];
  const won = end.position === map.length - 1 && end.gems.length === map.split('*').length - 1 && !end.feedback;
  end.won = won;
  end.feedback ||= won ? 'Portal terbuka! ' + (program.includes('ulang') ? 'Blok ulang menjalankan aksi sebelumnya dua kali lagi.' : 'Robot menjalankan blok sesuai urutan dari kiri ke kanan.') : 'Program selesai. Kumpulkan semua kristal dan capai bendera.';
  return frames;
}




