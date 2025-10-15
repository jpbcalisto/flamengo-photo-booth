import React from 'react';

const UrubuIcon: React.FC = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-10 w-10 sm:h-12 sm:w-12 text-red-600"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    {/* Red circle */}
    <circle cx="12" cy="12" r="12" />
    
    {/* Two horizontal black stripes */}
    <rect x="0" y="5" width="24" height="4" fill="#000" />
    <rect x="0" y="15" width="24" height="4" fill="#000" />
  </svg>
);


export const Header: React.FC = () => {
  return (
    <header className="w-full text-center border-b-2 border-red-600 pb-4">
      <div className="flex items-center justify-center gap-4">
        <UrubuIcon />
        <div>
          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-wider text-red-600">
            Flamengo
          </h1>
          <h2 className="text-xl sm:text-2xl font-semibold text-white">A sua história</h2>
        </div>
      </div>
      <p className="text-gray-300 mt-2 max-w-2xl mx-auto">
        Transforme-se em uma lenda do Mengão! Carregue sua foto e escolha um tema.
      </p>
    </header>
  );
};