
import React, { useState, useEffect } from 'react';
import HomePage from './components/HomePage';
import GeneratorPage from './components/GeneratorPage';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<'home' | 'generator'>('home');

  const playClickSound = () => {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(440, audioContext.currentTime); // A4
    oscillator.frequency.exponentialRampToValueAtTime(880, audioContext.currentTime + 0.1);

    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.1);
  };

  const handleNavigate = (page: 'home' | 'generator') => {
    playClickSound();
    setCurrentPage(page);
  };

  return (
    <div className="mobile-frame bg-gradient-to-b from-[#020617] via-[#1e1b4b] to-[#020617] min-h-screen overflow-y-auto">
      {currentPage === 'home' ? (
        <HomePage onStart={() => handleNavigate('generator')} />
      ) : (
        <GeneratorPage onBack={() => handleNavigate('home')} playClickSound={playClickSound} />
      )}
    </div>
  );
};

export default App;
