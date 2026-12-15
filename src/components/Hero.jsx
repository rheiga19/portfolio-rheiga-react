import { useEffect, useState } from 'react';
import { ArrowRight, Github, Instagram, Linkedin, Send, Terminal } from 'lucide-react';
import Lanyard from './Lanyard/Lanyard';

const roles = ['Linux Administrator', 'DevOps', 'Web Developer'];
const promptLines = [
  'Available for Infrastructure & Web Projects',
  'sudo apt install rheiga-ruhul-qudus',
  'docker compose up -d --build',
];

export default function Hero() {
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentLine = promptLines[lineIndex];

    if (!isDeleting && charIndex === currentLine.length) {
      const pause = setTimeout(() => setIsDeleting(true), 1800);
      return () => clearTimeout(pause);
    }

    if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setLineIndex((prev) => (prev + 1) % promptLines.length);
      return;
    }

    const timeout = setTimeout(
      () => setCharIndex((prev) => prev + (isDeleting ? -1 : 1)),
      isDeleting ? 28 : 55
    );

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, lineIndex]);

  const typedText = promptLines[lineIndex].slice(0, charIndex);
  return (
    <section
      id="home"
      className="min-h-screen flex items-center pt-24 pb-12 px-4 sm:px-6 max-w-6xl mx-auto"
    >
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-7 space-y-5 sm:space-y-6 text-center lg:text-left flex flex-col items-center lg:items-start">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-zinc-800 bg-zinc-900/70 text-xs font-mono text-zinc-300 backdrop-blur-sm">
          <Terminal className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
          <span className="text-zinc-500 select-none">$</span>
          <span className="min-h-[1rem]">{typedText}</span>
          <span
            aria-hidden="true"
            className="inline-block w-1.5 h-3.5 bg-zinc-300 animate-pulse"
          />
        </div>

        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-zinc-100 leading-tight">
          Hi, I&apos;m{' '}
          <span className="bg-gradient-to-r from-zinc-100 via-zinc-300 to-zinc-500 bg-clip-text text-transparent">
            Rheiga Ruhul Qudus
          </span>
        </h1>

        <div className="flex flex-wrap justify-center lg:justify-start gap-2 sm:gap-2.5">
          {roles.map((role) => (
            <span
              key={role}
              className="px-4 py-1.5 text-sm font-medium rounded-full border border-zinc-700/80 bg-zinc-900/80 text-zinc-200 shadow-sm"
            >
              {role}
            </span>
          ))}
        </div>

        <p className="text-zinc-400 text-base sm:text-lg leading-relaxed max-w-2xl">
          Saya berfokus pada pengelolaan server Linux, otomatisasi infrastruktur DevOps,
          serta pengembangan aplikasi web modern yang cepat, aman, dan skalabel.
        </p>

        <div className="flex flex-wrap justify-center lg:justify-start items-center gap-3 sm:gap-4 pt-2">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-zinc-100 text-zinc-950 font-medium text-sm hover:bg-zinc-200 transition-colors"
          >
            Lihat Projects
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-zinc-800 bg-zinc-900/70 text-zinc-200 font-medium text-sm hover:bg-zinc-800/80 transition-colors"
          >
            Hubungi Saya
          </a>
        </div>

        <div className="flex items-center justify-center lg:justify-start gap-3 pt-4">
          <a
            href="https://github.com/rheiga19"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2.5 rounded-lg border border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:text-zinc-100 hover:border-zinc-600 transition-colors"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href="https://www.linkedin.com/in/rheiga-ruhul-qudus"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2.5 rounded-lg border border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:text-zinc-100 hover:border-zinc-600 transition-colors"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href="https://www.instagram.com/rheiga.rq_19"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="p-2.5 rounded-lg border border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:text-zinc-100 hover:border-zinc-600 transition-colors"
          >
            <Instagram className="w-5 h-5" />
          </a>
          <a
            href="https://t.me/rheiga19"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Telegram"
            className="p-2.5 rounded-lg border border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:text-zinc-100 hover:border-zinc-600 transition-colors"
          >
            <Send className="w-5 h-5" />
          </a>
        </div>
        </div>
        <div className="lg:col-span-5 flex justify-center items-center h-[360px] sm:h-[440px] lg:h-[540px] w-full order-first lg:order-none">
          <Lanyard position={[0, 0, 15]} gravity={[0, -40, 0]} fov={20} transparent={true} />
        </div>
      </div>
    </section>
  );
}
