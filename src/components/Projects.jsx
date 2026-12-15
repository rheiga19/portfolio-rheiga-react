import { ExternalLink, FolderGit2 } from 'lucide-react';

const projects = [
  {
    title: 'Proxmox & Docker HomeLab',
    description:
      'Arsitektur virtualisasi dan containerization untuk layanan internal dengan monitoring dan backup otomatis.',
    tags: ['Proxmox', 'Docker', 'Linux'],
    link: '#',
  },
  {
    title: 'OpenShift CI/CD Pipeline',
    description:
      'Otomatisasi build, testing, dan deployment aplikasi web ke cluster OpenShift menggunakan Git workflow.',
    tags: ['OpenShift', 'Git', 'DevOps'],
    link: '#',
  },
  {
    title: 'Modern Web Portfolio',
    description:
      'Aplikasi web portofolio responsif bertema dark gray dengan animasi canvas interaktif.',
    tags: ['React', 'Tailwind CSS', 'Vite'],
    link: '#',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 max-w-6xl mx-auto">
      <div className="space-y-4 mb-12">
        <p className="text-xs uppercase tracking-widest text-zinc-500 font-semibold">
          Portofolio
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold text-zinc-100">
          Projects Pilihan
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div
            key={project.title}
            className="group p-6 rounded-2xl border border-zinc-800/80 bg-zinc-900/50 backdrop-blur-sm hover:border-zinc-600 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <FolderGit2 className="w-6 h-6 text-zinc-400 group-hover:text-zinc-200 transition-colors" />
                <a
                  href={project.link}
                  className="text-zinc-500 hover:text-zinc-200 transition-colors"
                  aria-label={`Buka ${project.title}`}
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
              <h3 className="text-lg font-semibold text-zinc-100 mb-2">
                {project.title}
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                {project.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-xs rounded-lg bg-zinc-800/80 text-zinc-300 border border-zinc-700/50"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
