import type { ReactNode } from 'react';

export interface BebrasTask {
  title: string;
  topic: string;
  story: string;
  question?: string;
  visual?: ReactNode;
  options: string[];
  answer: number;
  hint: string;
  explain: string;
}

const navy = '#041A5A';
const blue = '#1870FF';
const yellow = '#FFC928';

function Boats() {
  return <svg viewBox="0 0 356 124" role="img" aria-label="Antrean dari depan ke belakang. Perahu A membawa 3 peti, B 1 peti, C 2 peti, D 1 peti.">
    <path d="M8 93 Q24 87 40 93 T72 93 T104 93 T136 93 T168 93 T200 93 T232 93 T264 93 T296 93 T328 93 T350 93" fill="none" stroke={blue} opacity=".45" strokeWidth="3"/>
    {[3,1,2,1].map((count,i)=><g key={i} transform={`translate(${i*86+9},0)`}>
      <text x="32" y="26" textAnchor="middle" fill={navy} fontWeight="800" fontSize="17">{'ABCD'[i]}</text>
      {Array.from({length:count},(_,j)=><g key={j} transform={`translate(${6+j*19},48)`}><rect width="16" height="18" rx="2" fill={yellow} stroke={navy}/><path d="m2 3 12 12" stroke={navy}/></g>)}
      <path d="M0 67 H70 L58 83 H14 Z" fill={i%2?blue:navy}/>
    </g>)}
    <text x="10" y="117" fontSize="14" fill={navy}>Depan</text><text x="346" y="117" textAnchor="end" fontSize="14" fill={navy}>Belakang</text>
  </svg>;
}

function Weaving() {
  return <div role="img" aria-label="Aturan tenun. Wajik menjadi wajik dan bulat. Bulat menjadi wajik. Pita awal dari kiri ke kanan berupa wajik, bulat, wajik.">
    {[['◆','◆ ●'],['●','◆']].map(([from,to])=><div key={from} aria-hidden="true" className="flex items-center justify-center gap-5 py-1 text-2xl font-black text-[#041A5A]"><span className="w-9 text-center">{from}</span><span className="text-[#1870FF]">→</span><span className="w-20">{to}</span></div>)}
    <p aria-hidden="true" className="mt-3 border-t border-[#DCE7FB] pt-3 text-center text-sm font-semibold">Pita awal <span className="ml-2 tracking-widest">◆ ● ◆</span></p>
  </div>;
}

function LogTable({head,rows}:{head:string[];rows:string[][]}) {
  return <table className="w-full text-left text-sm text-[#041A5A]">
    <thead><tr>{head.map(v=><th key={v} scope="col" className="border-b-2 border-[#041A5A] px-2 py-2 align-bottom">{v}</th>)}</tr></thead>
    <tbody>{rows.map(([first,...cells])=><tr key={first} className="border-b border-[#DCE7FB] last:border-0"><th scope="row" className="px-2 py-2">{first}</th>{cells.map((cell,i)=><td key={i} className="px-2 py-2">{cell}</td>)}</tr>)}</tbody>
  </table>;
}

function FerryMap() {
  const points = [[32,84,'S'],[120,32,'A'],[224,32,'C'],[166,131,'B'],[319,84,'G']] as const;
  return <svg viewBox="0 0 354 161" role="img" aria-label="Peta perjalanan dua arah dalam menit. S ke A 2, A ke C 2, C ke G 1, S ke C 5, S ke B 3, B ke G 2. Feri menghubungkan B dan G.">
    <g stroke={blue} strokeWidth="3" fill="none"><path d="M32 84 120 32H224L319 84 M32 84 224 32 M32 84 166 131"/><path strokeDasharray="6 5" d="M166 131 319 84"/></g>
    {[[73,49,2],[172,31,2],[273,54,1],[130,62,5],[94,107,3],[246,110,2]].map(([x,y,n])=><g key={x}><circle cx={x} cy={y} r="10" fill="#F4F8FF"/><text x={x} y={y+5} textAnchor="middle" fill={navy} fontSize="15" fontWeight="700">{n}</text></g>)}
    {points.map(([x,y,n])=><g key={n}><circle cx={x} cy={y} r="16" fill={n==='S'||n==='G'?yellow:navy}/><text x={x} y={y+6} textAnchor="middle" fill={n==='S'||n==='G'?navy:'white'} fontWeight="800">{n}</text></g>)}
  </svg>;
}

export const riverTasks: BebrasTask[] = [
  {
    title:'Satu peti tiap giliran',topic:'Antrean',
    story:'Di dermaga sungai, penjaga menurunkan satu peti dari perahu paling depan. Jika masih membawa peti, perahu itu pindah ke belakang antrean. Perahu yang sudah kosong langsung pulang.',
    visual:<Boats/>, question:'Dalam urutan apa perahu-perahu itu pulang?',
    options:['A → B → C → D','B → C → D → A','B → D → C → A','D → B → A → C'],answer:2,
    hint:'Sesudah A dilayani satu kali, A masih membawa dua peti. Di mana posisinya saat B pulang?',
    explain:'Pada putaran pertama, B dan D langsung kosong. Yang tersisa di antrean adalah A dengan dua peti, lalu C dengan satu. A menurunkan satu peti dan mengantre lagi, sehingga C pulang sebelum A. Urutannya B, D, C, A.'
  },
  {
    title:'Pita dari rumah tenun',topic:'Pola penggantian',
    story:'Pada setiap putaran, alat tenun membaca pita lama dari kiri ke kanan. Setiap cap diganti sesuai dua aturan di bawah. Cap baru baru dibaca pada putaran berikutnya.',
    visual:<Weaving/>,question:'Setelah dua putaran dari pita awal, ada berapa cap bulat?',
    options:['2 cap bulat','3 cap bulat','4 cap bulat','5 cap bulat'],answer:1,
    hint:'Tuliskan hasil putaran pertama. Perhatikan cap lama mana yang akan menghasilkan satu bulatan pada putaran kedua.',
    explain:'Putaran pertama menghasilkan ◆ ● | ◆ | ◆ ●. Ada tiga wajik pada pita itu. Pada putaran kedua setiap wajik menghasilkan satu bulatan, sedangkan setiap bulatan menghasilkan wajik saja. Jadi ada tiga bulatan.'
  },
  {
    title:'Kapan jembatan bisa dibuka?',topic:'Pekerjaan paralel',
    story:'Dua regu berang-berang mulai bekerja bersamaan. Satu regu mengerjakan jalur papan, regu lain mengerjakan jalur tali. Setiap regu mengikuti urutan di tabel. Inspeksi baru bisa dimulai saat kedua jalur selesai.',
    visual:<LogTable head={['Regu','Pekerjaan pertama','Berikutnya']} rows={ [['Papan','Potong balok · 3 jam','Pasang lantai · 2 jam'],['Tali','Pintal tali · 2 jam','Ikat pagar · 4 jam']] }/>,
    question:'Inspeksi memakan satu jam. Paling cepat, berapa jam sejak mulai bekerja jembatan bisa dibuka?',
    options:['5 jam','6 jam','12 jam','7 jam'],answer:3,
    hint:'Hitung waktu tiap regu secara terpisah. Regu yang selesai dulu bisa menunggu di jembatan.',
    explain:'Lantai siap setelah 3 + 2 = 5 jam. Pagar siap setelah 2 + 4 = 6 jam. Kedua regu bekerja bersamaan, jadi inspektur bisa mulai pada jam ke-6. Jembatan dibuka satu jam kemudian.'
  },
  {
    title:'Mesin sortir salah kirim',topic:'Menguji aturan',
    story:'Mesin seharusnya mengirim keping persegi bertitik dua ke kotak Daun. Semua keping lain masuk kotak Batu. Nara mencoba empat keping dan mencatat hasil yang benar-benar keluar.',
    visual:<LogTable head={['Keping uji','Kotak keluaran']} rows={ [['Lingkaran · 1 titik','Batu'],['Lingkaran · 2 titik','Daun'],['Persegi · 1 titik','Batu'],['Persegi · 2 titik','Batu']] }/>,
    question:'Aturan mana yang sedang dijalankan mesin untuk mengirim keping ke kotak Daun?',
    options:['Harus lingkaran dan bertitik dua','Cukup bertitik dua','Harus persegi dan bertitik satu','Cukup berbentuk lingkaran'],answer:0,
    hint:'Bandingkan dua keping bertitik dua. Lalu bandingkan kedua lingkaran.',
    explain:'Persegi bertitik dua masuk Batu, jadi jumlah titik saja belum cukup. Lingkaran bertitik satu juga masuk Batu, jadi bentuk saja belum cukup. Hanya gabungan lingkaran dan dua titik yang cocok dengan keempat hasil uji.'
  },
  {
    title:'Feri di tikungan sungai',topic:'Rute tercepat',
    story:'Kurir berangkat dari S pada menit ke-0 menuju G. Angka di peta menunjukkan lama perjalanan dalam menit. Jalur putus-putus B–G memakai feri yang hanya berangkat pada menit genap. Kurir boleh menunggu.',
    visual:<FerryMap/>,question:'Lewat rute mana kurir paling cepat sampai di G?',
    options:['S → B → G','S → C → G','S → A → C → G','Rute lewat A dan lewat B sama cepat'],answer:2,
    hint:'Kalau tiba di B pada menit ke-3, kapan feri berikutnya bisa berangkat?',
    explain:'Lewat A dan C perlu 2 + 2 + 1 = 5 menit. Jalur langsung ke C lalu G perlu 6 menit. Lewat B, kurir tiba pada menit ke-3, menunggu sampai menit ke-4, lalu berlayar 2 menit dan tiba pada menit ke-6.'
  },
  {
    title:'Ketukan dari seberang',topic:'Mengurai pesan',
    story:'Penjaga mengirim nama barang dengan bunyi pendek (•) dan panjang (—). Satu barang dikirim sebagai satu kode. Bunyi dari beberapa barang disambung tanpa jeda.',
    visual:<div><LogTable head={['Barang','Kode']} rows={ [['Tali','•'],['Paku','— •'],['Kayu','— —']] }/><p className="mt-3 text-center text-sm">Pesan diterima</p><p className="text-center text-xl font-black tracking-wide" aria-label="panjang, pendek, pendek, panjang, panjang, panjang, pendek">— • • — — — •</p></div>,
    question:'Barang apa yang disebut ketiga dalam pesan?',
    options:['Paku','Kayu','Tali','Urutannya tidak bisa ditentukan'],answer:1,
    hint:'Baca dari kiri. Bunyi pendek sendirian sudah lengkap. Kalau kode dimulai dengan bunyi panjang, baca satu bunyi lagi.',
    explain:'Pisahkan pesan menjadi [— •] [•] [— —] [— •]. Penjaga mengirim Paku, Tali, Kayu, lalu Paku. Batas tiap barang dapat ditemukan tanpa jeda karena tidak ada kode lengkap yang menjadi awalan kode lain.'
  },
];
