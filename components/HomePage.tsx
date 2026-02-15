
import React from 'react';
import Logo from './Logo';
import { Youtube, Instagram, Facebook } from 'lucide-react';

interface HomePageProps {
  onStart: () => void;
}

const HomePage: React.FC<HomePageProps> = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center justify-between min-h-screen py-12 px-6 text-center">
      <div className="mt-10">
        <Logo />
      </div>

      <div className="w-full flex flex-col items-center gap-8">
        <button 
          onClick={onStart}
          className="w-full max-w-xs bg-white text-[#1e1b4b] font-black text-2xl py-5 rounded-2xl shadow-[0_10px_0_0_#4c1d95] hover:shadow-[0_5px_0_0_#4c1d95] active:shadow-none hover:translate-y-1 active:translate-y-2 transition-all duration-150 transform uppercase"
        >
          انشئ صورة
        </button>

        <div className="flex flex-col items-center gap-4">
          <p className="text-white/80 font-bold text-lg">تابعونا على وسائل التواصل الاجتماعي</p>
          <div className="flex gap-6">
            <SocialIcon 
              href="https://www.youtube.com/@TATAKIX_FF" 
              icon={<Youtube size={28} />} 
              color="bg-red-600" 
            />
            <SocialIcon 
              href="https://www.instagram.com/hbibyara96/?__pwa=1" 
              icon={<Instagram size={28} />} 
              color="bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600" 
            />
            <SocialIcon 
              href="https://www.facebook.com/profile.php?id=100057490442977" 
              icon={<Facebook size={28} />} 
              color="bg-blue-600" 
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-1 text-white/90">
        <p className="text-xl font-bold">تم تصميمه بواسطة</p>
        <p className="text-lg font-black bg-white/10 px-6 py-2 rounded-full backdrop-blur-sm border border-white/20">
          حطاب ريان
        </p>
      </div>
    </div>
  );
};

const SocialIcon: React.FC<{ href: string; icon: React.ReactNode; color: string }> = ({ href, icon, color }) => (
  <a 
    href={href} 
    target="_blank" 
    rel="noopener noreferrer" 
    className={`${color} p-3 rounded-full text-white shadow-lg hover:scale-110 active:scale-95 transition-all transform`}
  >
    {icon}
  </a>
);

export default HomePage;
