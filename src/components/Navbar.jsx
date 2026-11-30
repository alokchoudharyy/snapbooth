import { Camera } from 'lucide-react';
export default function Navbar({ go }) {
  const jump = (id) => { go('home'); setTimeout(() => (id ? document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }) : window.scrollTo({ top: 0, behavior: 'smooth' })), 60); };
  return (
    <header className="sticky top-0 z-30 border-b border-pink/60 bg-cream/85 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <button onClick={() => jump()} className="flex items-center gap-2 font-display text-2xl" aria-label="SnapBooth home">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-pink"><Camera size={18} /></span>SnapBooth
        </button>
        <div className="flex items-center gap-1 text-sm sm:gap-4 sm:text-base">
          <button className="rounded-full px-3 py-2 hover:bg-pink" onClick={() => jump()}>Home</button>
          <button className="rounded-full px-3 py-2 hover:bg-pink" onClick={() => jump('templates')}>Templates</button>
          <button className="rounded-full px-3 py-2 hover:bg-pink" onClick={() => jump('about')}>About</button>
        </div>
      </nav>
    </header>
  );
}
