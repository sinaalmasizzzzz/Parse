import React, { useState, useEffect } from 'react';
import { ClipboardIcon } from './icons/ClipboardIcon';
import { CheckIcon } from './icons/CheckIcon';

interface OutputDisplayProps {
  text: string;
}

const OutputDisplay: React.FC<OutputDisplayProps> = ({ text }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (text) {
      navigator.clipboard.writeText(text);
      setCopied(true);
    }
  };

  useEffect(() => {
    if (copied) {
      const timer = setTimeout(() => setCopied(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [copied]);

  const renderedContent = () => {
    if (!text) {
      return <p className="text-slate-500">خروجی در اینجا نمایش داده می‌شود...</p>;
    }
    return <p className="whitespace-pre-wrap">{text}</p>;
  };

  return (
    <div className="relative bg-slate-800 border border-slate-700 rounded-lg shadow-inner p-1 h-64 md:h-80 flex flex-col">
       <button 
        onClick={handleCopy}
        className="absolute top-2 left-2 p-2 rounded-md bg-slate-700 hover:bg-slate-600 transition-colors text-slate-400 hover:text-slate-200 disabled:opacity-50 z-10"
        disabled={!text}
        aria-label="کپی کردن متن"
        >
        {copied ? <CheckIcon className="w-5 h-5 text-green-400"/> : <ClipboardIcon className="w-5 h-5"/>}
      </button>
      <div className="w-full flex-grow bg-transparent text-slate-200 p-3 overflow-y-auto">
        {renderedContent()}
      </div>
    </div>
  );
};

export default OutputDisplay;