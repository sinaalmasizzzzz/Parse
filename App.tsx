import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import TextInput from './components/TextInput';
import OutputDisplay from './components/OutputDisplay';
import LoadingSpinner from './components/LoadingSpinner';
import { streamPurifyPersianText } from './services/geminiService';

const App: React.FC = () => {
  const [inputText, setInputText] = useState<string>('');
  const [purifiedText, setPurifiedText] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handlePurifyClick = useCallback(async () => {
    if (!inputText.trim()) {
      setError('لطفاً متنی برای ویرایش وارد کنید.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setPurifiedText('');

    try {
      await streamPurifyPersianText(inputText, (chunk) => {
        setPurifiedText(prevText => prevText + chunk);
      });
    } catch (err) {
      setError('خطایی در هنگام ارتباط با سرویس رخ داد. لطفاً دوباره تلاش کنید.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [inputText]);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-4xl mx-auto">
        <Header />
        <main className="mt-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <TextInput
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="متن خود را اینجا وارد کنید..."
            />
            <div className="relative">
              {isLoading && !purifiedText && (
                 <div className="absolute inset-0 flex items-center justify-center bg-slate-800 bg-opacity-75 rounded-lg z-10">
                   <LoadingSpinner />
                 </div>
              )}
              <OutputDisplay text={purifiedText} />
            </div>
          </div>
          <div className="mt-6 flex flex-col items-center justify-center">
            <button
              onClick={handlePurifyClick}
              disabled={isLoading}
              className="px-8 py-3 bg-cyan-600 text-white font-bold rounded-lg hover:bg-cyan-500 disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors duration-300 shadow-lg shadow-cyan-600/30 w-full sm:w-auto"
            >
              {isLoading ? 'در حال پردازش...' : 'سره‌سازی متن'}
            </button>
            {error && <p className="mt-4 text-red-400">{error}</p>}
          </div>
        </main>
      </div>
       <footer className="w-full max-w-4xl mx-auto text-center mt-12 pb-4">
          <p className="text-slate-500 text-sm">
            ساخته شده با هوش مصنوعی Gemini
          </p>
        </footer>
    </div>
  );
};

export default App;