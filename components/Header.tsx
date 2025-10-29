
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-slate-900/60 backdrop-blur-md border-b border-slate-700 sticky top-0 z-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <div className="text-2xl font-black tracking-tighter text-slate-200">
              DX<span className="text-indigo-400">.</span>Tech
            </div>
            <h1 className="text-xl font-semibold ml-4 text-slate-300">
              Maps Data Extractor
            </h1>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
