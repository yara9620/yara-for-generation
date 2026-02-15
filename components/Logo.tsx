
import React from 'react';

const Logo: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      {/* تم إزالة رسمة الكاميرا بناءً على الطلب */}
      <h1 className="text-5xl font-black text-white tracking-tighter uppercase drop-shadow-[0_5px_15px_rgba(255,255,255,0.3)]">
        ai <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-purple-300">yarachat</span>
      </h1>
      <div className="h-1 w-20 bg-white/30 rounded-full mt-2"></div>
    </div>
  );
};

export default Logo;
