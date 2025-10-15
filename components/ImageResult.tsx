import React from 'react';
import type { Theme } from '../types';

interface ImageResultProps {
  imageSrc: string;
  onRegenerate: () => void;
  onBackToSelection: () => void;
  userName: string;
  theme: Theme | null;
}

const getPersonalizedMessage = (theme: Theme | null, name: string): string => {
    if (!theme) {
        return `Sua foto está pronta, ${name}!`;
    }
    // Capitalize first letter of the name
    const capitalizedName = name.charAt(0).toUpperCase() + name.slice(1);

    switch (theme.id) {
        case 'contrato':
            return `Bem-vindo ao Mengão, ${capitalizedName}!`;
        case 'foto-oficial':
            return `Apresentando o novo craque da Nação, ${capitalizedName}!`;
        case 'em-campo':
            return `É o ${capitalizedName} em campo, mostrando sua raça!`;
        case 'celebrando-gol':
            return `GOOOOOOL! ${capitalizedName} para a Magnética!`;
        case 'levantando-trofeu':
            return `A glória é sua, ${capitalizedName}! Campeão!`;
        case 'autografos':
            return `Ídolo! ${capitalizedName} retribuindo o carinho da torcida.`;
        default:
            return `Sua foto está pronta, ${capitalizedName}!`;
    }
};


const DownloadIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
    </svg>
);

const RegenerateIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h5M5.222 12.888a8.954 8.954 0 0110.332-1.468 8.954 8.954 0 014.77 8.536m-2.112.536A8.954 8.954 0 015.11 7.11m13.78 13.78A8.954 8.954 0 014.332 9.668" />
    </svg>
);

const BackIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
    </svg>
);

const ShareIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12s-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6.002l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.367a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
    </svg>
);


export const ImageResult: React.FC<ImageResultProps> = ({ imageSrc, onRegenerate, onBackToSelection, userName, theme }) => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = imageSrc;
    link.download = 'flamengo-photo-booth.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleShare = async () => {
    try {
      const response = await fetch(imageSrc);
      const blob = await response.blob();
      const file = new File([blob], 'flamengo-photo-booth.png', { type: blob.type });

      const shareData = {
        title: 'Minha Foto de Lenda do Flamengo!',
        text: 'Olha a foto que eu criei na Cabine de Fotos IA do Flamengo! #Flamengo #IA #Mengão',
        files: [file],
      };

      if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
        await navigator.share(shareData);
      } else {
        alert('Seu navegador não suporta o compartilhamento direto de arquivos. Por favor, baixe a imagem para compartilhá-la.');
      }
    } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') {
            console.log('Share action was canceled by the user.');
        } else {
            console.error('Erro ao compartilhar:', error);
            alert('Ocorreu um erro ao tentar compartilhar. Por favor, baixe a imagem e compartilhe manualmente.');
        }
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto flex flex-col items-center">
      <h3 className="text-3xl font-bold mb-6 text-center">{getPersonalizedMessage(theme, userName)}</h3>
      <div className="relative w-full max-w-lg aspect-square shadow-2xl group">
        <img
          src={imageSrc}
          alt="Torcedor do Flamengo gerado"
          className="w-full h-full rounded-lg object-cover"
        />
        <div className="absolute top-2 right-2 bg-black bg-opacity-50 text-white text-xs px-2 py-1 rounded">
          Gerado gratuitamente em fla.mundobola.com
        </div>
      </div>
      <div className="mt-8 flex flex-col sm:flex-row gap-4 w-full max-w-lg">
        <button
          onClick={handleDownload}
          className="flex-1 bg-red-600 text-white font-bold py-3 px-6 rounded-lg uppercase tracking-wider text-base transition-all duration-300 ease-in-out hover:bg-red-700 focus:outline-none focus:ring-4 focus:ring-red-500 focus:ring-opacity-50 flex items-center justify-center"
        >
          <DownloadIcon />
          Baixar
        </button>
        <button
          onClick={handleShare}
          className="flex-1 bg-white text-black font-bold py-3 px-6 rounded-lg uppercase tracking-wider text-base transition-all duration-300 ease-in-out hover:bg-gray-200 focus:outline-none focus:ring-4 focus:ring-gray-300 focus:ring-opacity-50 flex items-center justify-center"
        >
          <ShareIcon />
          Partilhar
        </button>
      </div>

      <div className="mt-8 text-center w-full max-w-lg">
        <p className="text-gray-400">Não está satisfeito com o resultado?</p>
        <div className="mt-4 flex flex-col sm:flex-row gap-4">
            <button
              onClick={onRegenerate}
              className="flex-1 bg-gray-700 text-white font-bold py-3 px-6 rounded-lg uppercase tracking-wider text-base transition-all duration-300 ease-in-out hover:bg-gray-600 focus:outline-none focus:ring-4 focus:ring-gray-500 focus:ring-opacity-50 flex items-center justify-center"
            >
              <RegenerateIcon />
              Gerar Novamente
            </button>
            <button
              onClick={onBackToSelection}
              className="flex-1 bg-gray-700 text-white font-bold py-3 px-6 rounded-lg uppercase tracking-wider text-base transition-all duration-300 ease-in-out hover:bg-gray-600 focus:outline-none focus:ring-4 focus:ring-gray-500 focus:ring-opacity-50 flex items-center justify-center"
            >
              <BackIcon />
              Mudar Cena
            </button>
        </div>
      </div>

       <p className="mt-6 text-gray-300 text-center">
        Mostre seu orgulho rubro-negro!
      </p>
    </div>
  );
};