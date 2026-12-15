import { useState } from 'react';
import { GitHubCalendar } from 'react-github-calendar';
import { Github } from 'lucide-react';

const currentYear = new Date().getFullYear();
const years = [currentYear, currentYear - 1, currentYear - 2];

export default function GitHubActivity() {
  const [selectedYear, setSelectedYear] = useState(currentYear);

  return (
    <section className="py-12 px-6 max-w-6xl mx-auto">
      <div className="p-6 sm:p-8 rounded-2xl border border-zinc-800/80 bg-zinc-900/50 backdrop-blur-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-zinc-800/80 border border-zinc-700/60 flex items-center justify-center">
              <Github className="w-5 h-5 text-zinc-200" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-zinc-100">
                GitHub Contributions
              </h3>
              <p className="text-xs text-zinc-400">
                Aktivitas kontribusi tahun {selectedYear} (@rheiga19)
              </p>
            </div>
          </div>

          {/* Year Selector */}
          <div className="flex items-center gap-2">
            {years.map((year) => (
              <button
                key={year}
                onClick={() => setSelectedYear(year)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                  selectedYear === year
                    ? 'bg-zinc-100 text-zinc-950 border-zinc-100'
                    : 'bg-zinc-950/60 text-zinc-400 border-zinc-800 hover:text-zinc-200 hover:border-zinc-700'
                }`}
              >
                {year}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto pb-2 flex justify-center">
          <GitHubCalendar
            username="rheiga19"
            year={selectedYear}
            colorScheme="dark"
            theme={{
              dark: ['#18181b', '#3f3f46', '#71717a', '#a1a1aa', '#f4f4f5'],
            }}
            blockSize={12}
            blockMargin={4}
            fontSize={12}
          />
        </div>
      </div>
    </section>
  );
}
