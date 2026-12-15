import { useEffect, useState } from 'react';

export default function RocketLaunch() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [visible, setVisible] = useState(false);
  const [launching, setLaunching] = useState(false);
  const [scrolling, setScrolling] = useState(false);

  useEffect(() => {
    let scrollTimeout;

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;

      setScrollProgress(progress);
      setVisible(scrollTop > 180);
      setScrolling(true);

      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        setScrolling(false);
      }, 180);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(scrollTimeout);
    };
  }, []);

  const handleLaunch = () => {
    if (launching) return;
    setLaunching(true);

    window.scrollTo({ top: 0, behavior: 'smooth' });

    setTimeout(() => {
      setLaunching(false);
    }, 750);
  };

  const radius = 22;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - scrollProgress);

  return (
    <button
      type="button"
      onClick={handleLaunch}
      aria-label="Launch to top"
      title="Back to top"
      className={`group fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full border border-zinc-800/90 bg-zinc-950/85 backdrop-blur-md shadow-lg shadow-black/40 transition-all duration-300 hover:border-zinc-600 hover:bg-zinc-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 ${
        visible || launching
          ? 'translate-y-0 opacity-100 pointer-events-auto'
          : 'translate-y-4 opacity-0 pointer-events-none'
      }`}
    >
      {/* Scroll progress ring */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
        viewBox="0 0 56 56"
      >
        <circle
          cx="28"
          cy="28"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="text-zinc-800/80"
        />
        <circle
          cx="28"
          cy="28"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className="text-zinc-200 transition-[stroke-dashoffset] duration-150 ease-out"
        />
      </svg>

      {/* Rocket + Thruster */}
      <div
        className={`relative flex flex-col items-center transition-transform duration-500 ease-in ${
          launching
            ? '-translate-y-16 scale-90 opacity-0'
            : scrolling
              ? 'animate-rocket-rumble'
              : 'group-hover:-translate-y-0.5'
        }`}
      >
        {/* Minimalist geometric rocket SVG */}
        <svg
          width="20"
          height="24"
          viewBox="0 0 24 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-zinc-100 transition-colors group-hover:text-white"
        >
          {/* Rocket body */}
          <path
            d="M12 2C12 2 17.5 6.8 17.5 14.5C17.5 17.6 16.5 20.2 15.6 21.8H8.4C7.5 20.2 6.5 17.6 6.5 14.5C6.5 6.8 12 2 12 2Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
            className="fill-zinc-900/90"
          />
          {/* Left fin */}
          <path
            d="M6.6 16.5L3.5 19.8V22.2L7.4 20.4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Right fin */}
          <path
            d="M17.4 16.5L20.5 19.8V22.2L16.6 20.4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Porthole */}
          <circle
            cx="12"
            cy="11.5"
            r="2.1"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>

        {/* Thruster plume (ignites on hover, scroll, or launch) */}
        <div
          className={`-mt-0.5 flex flex-col items-center transition-opacity duration-200 ${
            launching
              ? 'opacity-100 scale-y-150'
              : scrolling
                ? 'opacity-90'
                : 'opacity-0 group-hover:opacity-100'
          }`}
        >
          <span className="h-2.5 w-1.5 rounded-full bg-gradient-to-b from-amber-300 via-orange-500 to-transparent blur-[0.5px] animate-thruster-flicker" />
        </div>
      </div>
    </button>
  );
}
