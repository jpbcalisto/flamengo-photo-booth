import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { FileUpload } from './components/FileUpload';
import { ThemeSelector } from './components/ThemeSelector';
import { ImageResult } from './components/ImageResult';
import { Loader } from './components/Loader';
import { generateFlamengoImage } from './services/geminiService';
import { themes } from './constants';
import type { Theme, AppStep } from './types';
import { Step } from './types';

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>(Step.Upload);
  const [uploadedImage, setUploadedImage] = useState<{ file: File; preview: string } | null>(null);
  const [userName, setUserName] = useState<string>('');
  const [selectedTheme, setSelectedTheme] = useState<Theme | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = (file: File, preview: string, name: string) => {
    setUploadedImage({ file, preview });
    setUserName(name);
    setStep(Step.ThemeSelect);
  };

  const handleThemeSelect = (theme: Theme) => {
    setSelectedTheme(theme);
  };

  const handleGenerate = useCallback(async () => {
    if (!uploadedImage || !selectedTheme) {
      setError('Por favor, carregue uma imagem e selecione um tema.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setStep(Step.Generating);
    
    const fileToBase64 = (file: File): Promise<string> =>
      new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve((reader.result as string).split(',')[1]);
        reader.onerror = (error) => reject(error);
      });

    try {
      const base64data = await fileToBase64(uploadedImage.file);
      const mimeType = uploadedImage.file.type;
      
      const resultBase64 = await generateFlamengoImage(
        selectedTheme.prompt,
        base64data,
        mimeType
      );
      
      setGeneratedImage(`data:image/png;base64,${resultBase64}`);
      setStep(Step.Result);
    } catch (err) {
      console.error(err);
      const errorMessage = err instanceof Error ? err.message : 'Ocorreu um erro desconhecido durante a geração.';
      setError(errorMessage);
      setStep(Step.ThemeSelect);
    } finally {
      setIsLoading(false);
    }
  }, [uploadedImage, selectedTheme]);

  const handleBackToThemeSelect = () => {
    setStep(Step.ThemeSelect);
    setGeneratedImage(null);
    setError(null);
  };

  const handleResetApp = () => {
    setStep(Step.Upload);
    setUploadedImage(null);
    setSelectedTheme(null);
    setGeneratedImage(null);
    setError(null);
    setIsLoading(false);
    setUserName('');
  };

  const renderStep = () => {
    switch (step) {
      case Step.Upload:
        return <FileUpload onFileSelect={handleFileSelect} />;
      case Step.ThemeSelect:
        return (
          <ThemeSelector
            themes={themes}
            selectedTheme={selectedTheme}
            onThemeSelect={handleThemeSelect}
            onGenerate={handleGenerate}
            uploadedImagePreview={uploadedImage?.preview ?? ''}
            onResetApp={handleResetApp}
          />
        );
      case Step.Generating:
        return <Loader />;
      case Step.Result:
        return (
          <ImageResult
            imageSrc={generatedImage ?? ''}
            onRegenerate={handleGenerate}
            onBackToSelection={handleBackToThemeSelect}
            userName={userName}
            theme={selectedTheme}
          />
        );
      default:
        return <FileUpload onFileSelect={handleFileSelect} />;
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-4 sm:p-8 flex flex-col items-center">
      <Header />
      <main className="w-full max-w-5xl mx-auto mt-8 flex-grow">
        {error && (
          <div className="bg-yellow-500 text-black p-4 rounded-md mb-6 text-center">
            <strong>Erro:</strong> {error}
          </div>
        )}
        {renderStep()}
      </main>
      <footer className="text-center text-gray-500 text-sm mt-8 pb-4">
        <p>&copy; {new Date().getFullYear()} Cabine de Fotos IA - Flamengo. Apenas para uso não comercial de fãs.</p>
        <p>Oferecido por fla.mundobola.com</p>
      </footer>
    </div>
  );
};

export default App;