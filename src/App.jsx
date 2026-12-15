import AnimatedBackground from './components/AnimatedBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import GitHubActivity from './components/GitHubActivity';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import RocketLaunch from './components/RocketLaunch';

export default function App() {
  return (
    <div className="relative min-h-screen text-zinc-100">
      <AnimatedBackground />
      <Navbar />
      <main>
        <Hero />
        <About />
        <GitHubActivity />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <footer className="border-t border-zinc-800/70 py-8 text-center text-xs text-zinc-500">
        &copy; {new Date().getFullYear()} Rheiga Ruhul Qudus. Built with React &amp; Tailwind CSS.
      </footer>
      <RocketLaunch />
    </div>
  );
}
