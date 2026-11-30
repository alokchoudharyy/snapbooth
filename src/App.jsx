import { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Landing from './pages/Landing.jsx';
import Booth from './pages/Booth.jsx';

export default function App() {
  const [view, setView] = useState('home');
  return (
    <div className="min-h-screen">
      <Navbar go={setView} />
      {view === 'booth' ? <Booth onExit={() => setView('home')} /> : <Landing start={() => { setView('booth'); window.scrollTo(0, 0); }} />}
      <Footer />
    </div>
  );
}
