import { Heart } from 'lucide-react';
export default function Footer() {
  return (
    <footer className="mt-16 bg-lav/60 px-4 py-10 text-center">
      <p className="font-display text-2xl">SnapBooth</p>
      <p className="mx-auto mt-2 max-w-md text-sm">No accounts. No uploads. No tracking. Your photos stay in your browser and disappear when you close the tab.</p>
      <p className="mt-4 inline-flex items-center gap-1 text-sm">Made with <Heart size={14} className="fill-pink text-ink" /> for little moments</p>
    </footer>
  );
}
