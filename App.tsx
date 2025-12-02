import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BookingCalendar from './components/BookingCalendar';
import AiLab from './components/AiLab';
import Footer from './components/Footer';
import { PageView } from './types';

const App = () => {
  const [view, setView] = useState<PageView>(PageView.HOME);

  return (
    <div className="min-h-screen bg-[#03080c] text-white selection:bg-cyan-500/30 overflow-x-hidden font-sans">
      <Navbar setView={setView} currentView={view} />
      
      <main>
        {view === PageView.HOME && (
          <Hero setView={setView} />
        )}

        {view === PageView.BOOKING && (
          <BookingCalendar onBack={() => setView(PageView.HOME)} />
        )}

        {view === PageView.AI_LAB && (
          <AiLab onBack={() => setView(PageView.HOME)} onBook={() => setView(PageView.BOOKING)} />
        )}
      </main>

      {/* Only show footer on home or long pages */}
      {view !== PageView.AI_LAB && <Footer />}
      
      {/* Global overlay grid for texture */}
      <div className="fixed inset-0 grid-bg opacity-20 pointer-events-none z-0"></div>
    </div>
  );
};

export default App;