
import React from 'react';
import type { Theme } from '../types';

interface ThemeSelectorProps {
  themes: Theme[];
  selectedTheme: Theme | null;
  onThemeSelect: (theme: Theme) => void;
  onGenerate: () => void;
  uploadedImagePreview: string;
  onResetApp: () => void;
}

const ChangePhotoIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L15.232 5.232z" />
    </svg>
);


export const ThemeSelector: React.FC<ThemeSelectorProps> = ({
  themes,
  selectedTheme,
  onThemeSelect,
  onGenerate,
  uploadedImagePreview,
  onResetApp,
}) => {
  return (
    <div className="w-full">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold mb-2">Passo 2: Escolha um Tema</h3>
        <p className="text-gray-300">Selecione uma lenda ou um momento para se transformar.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Themes Grid */}
        <div className="md:col-span-8">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {themes.map((theme) => (
                <div
                key={theme.id}
                className={`cursor-pointer rounded-lg border-2 transition-all duration-200 p-4 flex flex-col justify-center items-center text-center bg-gray-800 h-28 hover:bg-gray-700 ${
                    selectedTheme?.id === theme.id ? 'border-red-600 scale-105' : 'border-gray-700 hover:border-red-500'
                }`}
                onClick={() => onThemeSelect(theme)}
                >
                  <h4 className="font-bold text-sm sm:text-base">
                    {theme.name}
                  </h4>
                  <p className="text-xs text-gray-400 mt-1">
                    {theme.description}
                  </p>
                </div>
            ))}
            </div>
        </div>

        {/* Control Panel */}
        <div className="md:col-span-4 bg-gray-900 p-6 rounded-lg shadow-2xl flex flex-col justify-between h-full">
          <div>
            <h4 className="text-xl font-bold mb-4 border-b border-gray-700 pb-2">Sua Seleção</h4>
            <div className="mb-4">
                <div className="flex justify-between items-center mb-2">
                    <p className="text-gray-400">Sua Foto:</p>
                    <button onClick={onResetApp} className="text-xs text-red-500 hover:text-red-400 flex items-center transition-colors">
                        <ChangePhotoIcon />
                        Trocar Foto
                    </button>
                </div>
              <img src={uploadedImagePreview} alt="Uploaded preview" className="w-full rounded-lg object-cover aspect-square"/>
            </div>
            {selectedTheme ? (
              <div>
                <p className="text-gray-400 mb-2">Tema Escolhido:</p>
                <div className="bg-gray-800 p-4 rounded-lg">
                  <h5 className="font-bold text-lg">{selectedTheme.name}</h5>
                  <p className="text-sm text-gray-300">{selectedTheme.description}</p>
                </div>
              </div>
            ) : (
              <div className="text-center text-gray-500 py-10">
                <p>Selecione um tema à esquerda para continuar.</p>
              </div>
            )}
          </div>

          <button
            onClick={onGenerate}
            disabled={!selectedTheme}
            className="w-full mt-6 bg-red-600 text-white font-bold py-4 px-4 rounded-lg uppercase tracking-wider text-lg transition-all duration-300 ease-in-out hover:bg-red-700 focus:outline-none focus:ring-4 focus:ring-red-500 focus:ring-opacity-50 disabled:bg-gray-600 disabled:cursor-not-allowed disabled:text-gray-400 transform hover:scale-105 disabled:scale-100"
          >
            Gerar Imagem
          </button>
        </div>
      </div>
    </div>
  );
};