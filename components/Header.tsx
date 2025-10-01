import React from 'react';

interface HeaderProps {
  onAddEmployee: () => void;
  onShowSummary: () => void;
  onResetWeek: () => void;
}

const Button: React.FC<{ onClick: () => void; children: React.ReactNode; className?: string }> = ({ onClick, children, className = '' }) => (
    <button
        onClick={onClick}
        className={`flex items-center gap-2 px-4 py-2 text-sm font-bold rounded-lg shadow-md transition-all transform hover:scale-105 focus:outline-none focus:ring-4 ${className}`}
    >
        {children}
    </button>
);


const Header: React.FC<HeaderProps> = ({ onAddEmployee, onShowSummary, onResetWeek }) => {
  return (
    <header className="bg-black/30 backdrop-blur-sm sticky top-0 z-10 border-b-2 border-fuchsia-500/50 shadow-lg shadow-black/30">
      <div className="container mx-auto px-4 md:px-6 py-4 flex justify-between items-center">
        <h1 className="text-3xl font-black tracking-wider uppercase" style={{ textShadow: '0 0 5px #f0f, 0 0 10px #f0f' }}>
          Central de Mando
        </h1>
        <div className="flex items-center gap-2 md:gap-4">
          <Button onClick={onAddEmployee} className="bg-green-500/80 hover:bg-green-500 text-white shadow-green-500/30 focus:ring-green-500/50">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" /></svg>
            <span className="hidden sm:inline">Reclutar Agente</span>
          </Button>
          <Button onClick={onShowSummary} className="bg-cyan-500/80 hover:bg-cyan-500 text-white shadow-cyan-500/30 focus:ring-cyan-500/50">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z" /></svg>
            <span className="hidden sm:inline">Informe</span>
          </Button>
          <Button onClick={onResetWeek} className="bg-fuchsia-600/80 hover:bg-fuchsia-600 text-white shadow-fuchsia-600/30 focus:ring-fuchsia-600/50">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 110 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" /></svg>
            <span className="hidden sm:inline">Reiniciar</span>
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;