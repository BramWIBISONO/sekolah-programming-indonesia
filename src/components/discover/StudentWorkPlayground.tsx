import React, { useState } from 'react';
import { Gamepad2, Play, ExternalLink, Code2, Sparkles, ShieldCheck } from 'lucide-react';
import { m as motion } from 'motion/react';

interface StudentScratchProject {
  id: string;
  title: string;
  creator: string;
  ageLevel: string;
  category: 'Game' | 'Animation' | 'Story' | 'Interactive';
  description: string;
  scratchEmbedId?: string;
  fallbackSimulatorHtml?: string;
}

const FEATURED_STUDENT_PROJECTS: StudentScratchProject[] = [
  {
    id: 'space-defender',
    title: 'Space Defender CT Adventure',
    creator: 'Karya Siswa SPI Core Level 2',
    ageLevel: 'Usia 9-11 Tahun',
    category: 'Game',
    description: 'Game arkade luar angkasa dengan logika pergerakan koordinat X-Y, deteksi benturan asteroid (collision detection), dan sistem score otomatis.',
    fallbackSimulatorHtml: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <style>
          body { margin: 0; background: #041A5A; color: white; font-family: sans-serif; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; overflow: hidden; }
          #canvas { background: #08112C; border: 2px solid #1870FF; border-radius: 12px; }
          .info { margin-top: 10px; font-size: 12px; color: #89BEFF; }
          button { background: #FFC928; border: none; padding: 6px 14px; font-weight: bold; border-radius: 6px; cursor: pointer; margin-top: 8px; }
        </style>
      </head>
      <body>
        <canvas id="canvas" width="400" height="260"></canvas>
        <div class="info">Gunakan Mouse/Sentuhan untuk menggerakkan kapal dan tembak target!</div>
        <script>
          const canvas = document.getElementById('canvas');
          const ctx = canvas.getContext('2d');
          let shipX = 200;
          let score = 0;
          let targets = [{x: 50, y: 30}, {x: 180, y: 50}, {x: 320, y: 40}];

          canvas.addEventListener('mousemove', (e) => {
            const rect = canvas.getBoundingClientRect();
            shipX = e.clientX - rect.left;
          });

          function loop() {
            ctx.clearRect(0,0,400,260);
            // Draw ship
            ctx.fillStyle = '#1870FF';
            ctx.beginPath();
            ctx.moveTo(shipX, 230);
            ctx.lineTo(shipX - 15, 250);
            ctx.lineTo(shipX + 15, 250);
            ctx.fill();

            // Draw targets
            ctx.fillStyle = '#FFC928';
            targets.forEach((t) => {
              ctx.beginPath();
              ctx.arc(t.x, t.y, 10, 0, Math.PI*2);
              ctx.fill();
              t.y += 0.8;
              if (t.y > 260) { t.y = 10; t.x = Math.random() * 360 + 20; }
              // Collision
              if (Math.abs(t.x - shipX) < 20 && Math.abs(t.y - 230) < 15) {
                score += 10;
                t.y = 10;
                t.x = Math.random() * 360 + 20;
              }
            });

            ctx.fillStyle = '#FFFFFF';
            ctx.font = '12px sans-serif';
            ctx.fillText('Skor Logika: ' + score, 15, 25);
            requestAnimationFrame(loop);
          }
          loop();
        </script>
      </body>
      </html>
    `
  },
  {
    id: 'smart-feeder',
    title: 'Smart Pet Feeder Logic Simulator',
    creator: 'Karya Siswa SPI Engineering Foundation',
    ageLevel: 'Usia 10-13 Tahun',
    category: 'Interactive',
    description: 'Simulasi logika otomasi pintu pakan hewan peliharaan berbasis sensor jarak ultrasonik, terinspirasi dari proyek pet feeder SPI.',
    fallbackSimulatorHtml: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <style>
          body { margin: 0; background: #F8FAFC; color: #041A5A; font-family: sans-serif; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; }
          .box { background: white; padding: 20px; border-radius: 16px; border: 2px solid #E2E8F0; text-align: center; width: 320px; }
          .door { width: 100px; height: 16px; background: #CBD5E1; margin: 15px auto; border-radius: 4px; transition: all 0.3s; }
          .open { background: #1870FF; transform: translateY(-10px); }
          .slider { width: 100%; margin: 15px 0; }
          .badge { display: inline-block; padding: 4px 10px; border-radius: 12px; font-size: 11px; font-weight: bold; background: #EEF4FF; color: #1870FF; }
        </style>
      </head>
      <body>
        <div class="box">
          <span class="badge">Sensor Jarak Otomatis</span>
          <h4 style="margin: 8px 0;">Status Katup Pakan</h4>
          <div id="door" class="door"></div>
          <div id="status" style="font-size: 13px; font-weight: bold; color: #64748B;">Katup Tertutup</div>
          <input type="range" id="dist" class="slider" min="5" max="100" value="70">
          <div style="font-size: 11px; color: #64748B;">Jarak Objek: <span id="distVal">70</span> cm (Buka jika &lt; 30cm)</div>
        </div>
        <script>
          const dist = document.getElementById('dist');
          const distVal = document.getElementById('distVal');
          const door = document.getElementById('door');
          const status = document.getElementById('status');

          dist.addEventListener('input', () => {
            const v = dist.value;
            distVal.innerText = v;
            if (v < 30) {
              door.classList.add('open');
              status.innerText = 'Katup Terbuka! Makanan Keluar.';
              status.style.color = '#10B981';
            } else {
              door.classList.remove('open');
              status.innerText = 'Katup Tertutup (Standby).';
              status.style.color = '#64748B';
            }
          });
        </script>
      </body>
      </html>
    `
  }
];

export const StudentWorkPlayground: React.FC = () => {
  const [activeProject, setActiveProject] = useState<StudentScratchProject | null>(null);

  return (
    <div className="mt-14 p-6 sm:p-10 rounded-3xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#FFC928]/20 text-[#041A5A] dark:text-[#FFC928] mb-3">
          <Gamepad2 className="w-3.5 h-3.5" />
          Coba Karya Siswa (Playground)
        </div>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-[#041A5A] dark:text-white">
          Eksplorasi Proyek Coding Siswa SPI
        </h3>
        <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
          Siswa di SPI belajar membuat game, cerita animasi, dan simulasi interaktif mereka sendiri. Coba jalankan karya siswa langsung dalam simulasi interaktif di bawah ini:
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {FEATURED_STUDENT_PROJECTS.map((proj) => (
          <div
            key={proj.id}
            className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-[#1870FF]/10 text-[#1870FF] dark:bg-[#1870FF]/20 dark:text-[#89BEFF]">
                  {proj.category}
                </span>
                <span className="text-xs text-slate-500">{proj.ageLevel}</span>
              </div>
              <h4 className="text-lg font-bold text-[#041A5A] dark:text-white">{proj.title}</h4>
              <p className="text-xs font-semibold text-slate-500 mt-0.5">{proj.creator}</p>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
                {proj.description}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setActiveProject(proj)}
                className="h-10 px-4 rounded-xl bg-[#1870FF] hover:bg-[#1059D4] text-white font-bold text-xs flex items-center gap-2 cursor-pointer transition-colors shadow-sm"
              >
                <Play className="w-3.5 h-3.5" />
                Coba Karya Interaktif
              </button>
              <span className="text-[11px] text-slate-400 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                Isolated Sandbox
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Sandbox Modal */}
      {activeProject && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
              <div>
                <h4 className="font-bold text-sm text-[#041A5A] dark:text-white">{activeProject.title}</h4>
                <p className="text-xs text-slate-500">{activeProject.creator} • Sandboxed Preview</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white"
              >
                ✕
              </button>
            </div>

            {/* Isolated Iframe Sandbox with strict security */}
            <div className="w-full aspect-video bg-slate-950 flex items-center justify-center">
              {activeProject.fallbackSimulatorHtml && (
                <iframe
                  title={activeProject.title}
                  srcDoc={activeProject.fallbackSimulatorHtml}
                  sandbox="allow-scripts"
                  className="w-full h-full border-none"
                />
              )}
            </div>

            <div className="p-4 bg-white dark:bg-slate-900 flex justify-between items-center text-xs text-slate-500">
              <span>* Karya dijalankan dalam lingkungan terisolasi (sandbox) yang aman.</span>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="px-4 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 font-bold hover:bg-slate-200 cursor-pointer"
              >
                Tutup Playground
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
