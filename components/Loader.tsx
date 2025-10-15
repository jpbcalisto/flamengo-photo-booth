
import React from 'react';

export const Loader: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center h-full min-h-[400px]">
      <svg
        className="animate-spin -ml-1 mr-3 h-20 w-20 text-red-600"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        ></circle>
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        ></path>
      </svg>
      <h3 className="text-3xl font-bold mt-8 text-white">Gerando sua imagem...</h3>
      <p className="text-lg text-gray-300 mt-2">
        A magia da IA está trabalhando para te transformar em uma lenda. Aguarde um momento!
      </p>
    </div>
  );
};
