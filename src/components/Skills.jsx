const toolGroups = [
  {
    category: 'Infrastructure & DevOps Tools',
    items: ['Git', 'Docker', 'OpenShift', 'Proxmox', 'Hermes', 'Linux'],
  },
  {
    category: 'Web & Development',
    items: ['Laravel', 'Supabase', 'React', 'JavaScript', 'Tailwind CSS', 'Node.js'],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 max-w-6xl mx-auto">
      <div className="space-y-4 mb-12">
        <p className="text-xs uppercase tracking-widest text-zinc-500 font-semibold">
          Skills &amp; Tools
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold text-zinc-100">
          Teknologi yang Digunakan
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {toolGroups.map((group) => (
          <div
            key={group.category}
            className="p-6 rounded-2xl border border-zinc-800/80 bg-zinc-900/50 backdrop-blur-sm"
          >
            <h3 className="text-sm font-semibold text-zinc-300 mb-4">
              {group.category}
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="px-4 py-2 text-sm rounded-xl border border-zinc-800 bg-zinc-950/70 text-zinc-200 hover:border-zinc-600 transition-colors"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
