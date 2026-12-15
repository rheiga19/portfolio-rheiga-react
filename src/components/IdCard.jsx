import { useState } from 'react';
import { Code2 } from 'lucide-react';

export default function IdCard() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -y * 16, y: x * 16 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div className="flex flex-col items-center select-none">
      {/* Lanyard Strap */}
      <div className="w-7 h-20 bg-gradient-to-b from-zinc-800 via-zinc-900 to-zinc-800 border-x border-zinc-700/60 flex flex-col items-center justify-end pb-1 shadow-md">
        <span className="text-[7px] tracking-[0.25em] text-zinc-400 font-semibold uppercase rotate-90 origin-center mb-4 whitespace-nowrap">
          DEVOPS
        </span>
      </div>

      {/* Metal Clip */}
      <div className="w-9 h-4 rounded-t-md bg-gradient-to-b from-zinc-400 to-zinc-600 border border-zinc-300/40 shadow-sm flex items-center justify-center">
        <div className="w-3 h-1.5 rounded-full bg-zinc-900" />
      </div>

      {/* Interactive 3D Tilt ID Card */}
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: tilt.x === 0 && tilt.y === 0 ? 'transform 0.5s ease-out' : 'transform 0.1s ease-out',
        }}
        className="relative w-72 sm:w-80 rounded-2xl border border-zinc-700/80 bg-gradient-to-br from-zinc-900 via-zinc-950 to-zinc-900 shadow-[0_20px_50px_rgba(0,0,0,0.7)] overflow-hidden cursor-grab active:cursor-grabbing"
      >
        {/* Subtle top slot */}
        <div className="w-12 h-2 rounded-full bg-zinc-800 border border-zinc-700 mx-auto mt-3" />

        <div className="flex">
          {/* Main Card Content */}
          <div className="flex-1 p-5 space-y-5">
            {/* Card Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-zinc-300">
                <Code2 className="w-4 h-4 text-zinc-400" />
                <span className="text-[10px] font-bold tracking-widest uppercase text-zinc-400">
                  Developer
                </span>
              </div>
              <img src="/logo-r.svg" alt="Logo R" className="w-7 h-7" />
            </div>

            {/* Avatar / Monogram */}
            <div className="relative mx-auto w-32 h-32 rounded-2xl border border-zinc-700/70 bg-gradient-to-b from-zinc-800/80 to-zinc-900 flex items-center justify-center overflow-hidden shadow-inner">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(255,255,255,0.08),transparent_70%)]" />
              <span className="text-5xl font-extrabold tracking-tighter bg-gradient-to-b from-zinc-100 to-zinc-500 bg-clip-text text-transparent">
                R
              </span>
            </div>

            {/* Name & Role */}
            <div className="space-y-1 pt-1 border-t border-zinc-800/80">
              <h3 className="text-base font-bold tracking-tight text-zinc-100 uppercase">
                Rheiga Ruhul Qudus
              </h3>
              <p className="text-[11px] font-medium tracking-wider text-zinc-400 uppercase">
                Linux Admin • DevOps • Web Dev
              </p>
            </div>
          </div>

          {/* Right Vertical Strip */}
          <div className="w-9 bg-zinc-800/70 border-l border-zinc-700/60 flex items-center justify-center">
            <span className="text-[11px] font-bold tracking-[0.3em] text-zinc-300 uppercase whitespace-nowrap -rotate-90">
              PORTFOLIO ID
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
