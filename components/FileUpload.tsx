import React, { useState, useCallback, useRef } from 'react';

interface FileUploadProps {
  onFileSelect: (file: File, preview: string, name: string) => void;
}

const UploadIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
    </svg>
);

export const FileUpload: React.FC<FileUploadProps> = ({ onFileSelect }) => {
  const [error, setError] = useState<string | null>(null);
  const [fileData, setFileData] = useState<{ file: File; preview: string } | null>(null);
  const [name, setName] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      validateAndProcessFile(file);
    }
  };

  const handleDrop = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    const file = event.dataTransfer.files?.[0];
    if (file) {
      validateAndProcessFile(file);
    }
  }, []);

  const validateAndProcessFile = (file: File) => {
    setError(null);
    const allowedTypes = ['image/jpeg', 'image/png'];
    const maxSize = 10 * 1024 * 1024; // 10 MB

    if (!allowedTypes.includes(file.type)) {
      setError('Tipo de arquivo inválido. Por favor, carregue um arquivo JPG ou PNG.');
      return;
    }

    if (file.size > maxSize) {
      setError('O arquivo é muito grande. O tamanho máximo é de 10 MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      setFileData({ file, preview: e.target?.result as string });
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
  };
  
  const openFileDialog = () => {
    fileInputRef.current?.click();
  }

  const handleContinue = () => {
    if (fileData && name.trim()) {
        onFileSelect(fileData.file, fileData.preview, name.trim());
    } else {
        setError("Por favor, insira seu nome para continuar.");
    }
  };

  const handleReset = () => {
    setFileData(null);
    setName('');
    setError(null);
    if(fileInputRef.current) {
        fileInputRef.current.value = '';
    }
  };

  if (fileData) {
    return (
        <div className="w-full max-w-md mx-auto flex flex-col items-center justify-center p-6 transition-all duration-300 ease-in-out">
            <h3 className="text-2xl font-bold mb-4 text-center">Passo 1: Confirme seus dados</h3>
            <img src={fileData.preview} alt="Pré-visualização" className="w-48 h-48 rounded-full object-cover border-4 border-gray-700 mb-4" />
            <div className="w-full mb-4">
                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">Seu nome de craque:</label>
                <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ex: Zico, Gabi..."
                    className="w-full bg-gray-800 border border-gray-600 text-white rounded-lg p-3 focus:ring-2 focus:ring-red-500 focus:border-red-500 transition"
                    required
                />
            </div>
            {error && <p className="mb-4 text-red-500">{error}</p>}
            <div className="w-full flex flex-col gap-3">
                 <button 
                    onClick={handleContinue} 
                    disabled={!name.trim()}
                    className="w-full bg-red-600 text-white font-bold py-3 px-4 rounded-lg uppercase tracking-wider text-lg transition-all duration-300 ease-in-out hover:bg-red-700 disabled:bg-gray-600 disabled:cursor-not-allowed">
                    Continuar
                </button>
                 <button 
                    onClick={handleReset} 
                    className="w-full bg-gray-700 text-white font-bold py-2 px-4 rounded-lg uppercase tracking-wider text-sm transition-all duration-300 ease-in-out hover:bg-gray-600">
                    Trocar Foto
                </button>
            </div>
        </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col items-center justify-center p-6 transition-all duration-300 ease-in-out">
      <h3 className="text-2xl font-bold mb-4 text-center">Passo 1: Carregue sua foto</h3>
      <div
        className="w-full h-64 border-4 border-dashed border-red-600 rounded-lg flex flex-col items-center justify-center text-center cursor-pointer hover:border-red-500 hover:bg-gray-800 transition-colors"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onClick={openFileDialog}
        role="button"
        aria-label="Área para carregar foto"
      >
        <UploadIcon />
        <p className="mt-4 text-lg font-semibold">Arraste e solte sua foto aqui</p>
        <p className="text-gray-400">ou clique para selecionar</p>
        <input
          id="file-upload-input"
          ref={fileInputRef}
          type="file"
          accept="image/jpeg, image/png"
          onChange={handleFileChange}
          className="hidden"
        />
      </div>
      {error && <p className="mt-4 text-red-500">{error}</p>}
      <div className="mt-6 text-sm text-gray-400 text-center">
        <p>
          <strong>Requisitos:</strong>
        </p>
        <ul className="list-disc list-inside">
          <li>Formato JPG ou PNG</li>
          <li>Tamanho máximo: 10 MB</li>
          <li>Uma foto clara do seu rosto funciona melhor!</li>
        </ul>
      </div>
    </div>
  );
};