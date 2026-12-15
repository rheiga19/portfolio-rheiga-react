import { Server, ShieldCheck, Code2 } from 'lucide-react';

const highlights = [
  {
    icon: Server,
    title: 'Linux & Virtualization',
    desc: 'Administrasi sistem Linux, manajemen VM & container dengan Proxmox dan Docker.',
  },
  {
    icon: ShieldCheck,
    title: 'DevOps & Orchestration',
    desc: 'Otomatisasi CI/CD, manajemen cluster OpenShift, dan deployment yang andal.',
  },
  {
    icon: Code2,
    title: 'Modern Web Development',
    desc: 'Membangun antarmuka responsif dan backend terstruktur dengan teknologi web modern.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6 max-w-6xl mx-auto">
      <div className="space-y-4 mb-12">
        <p className="text-xs uppercase tracking-widest text-zinc-500 font-semibold">
          Tentang Saya
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold text-zinc-100">
          Fokus pada Infrastruktur &amp; Pengembangan Web
        </h2>
        <p className="text-zinc-400 max-w-2xl leading-relaxed">
          Menggabungkan keahlian sistem administrasi Linux dan praktik DevOps dengan
          pengembangan web modern untuk menghasilkan layanan yang stabil, cepat, dan mudah dipelihara.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {highlights.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="p-6 rounded-2xl border border-zinc-800/80 bg-zinc-900/50 backdrop-blur-sm hover:border-zinc-700 transition-colors"
            >
              <div className="w-11 h-11 rounded-xl bg-zinc-800/80 border border-zinc-700/60 flex items-center justify-center mb-4">
                <Icon className="w-5 h-5 text-zinc-200" />
              </div>
              <h3 className="text-lg font-semibold text-zinc-100 mb-2">{item.title}</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
