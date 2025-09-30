
import React from 'react';

interface TextInputProps {
  value: string;
  onChange: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
  placeholder?: string;
}

const TextInput: React.FC<TextInputProps> = ({ value, onChange, placeholder }) => {
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg shadow-inner p-1 focus-within:ring-2 focus-within:ring-cyan-500 transition-all duration-300">
      <textarea
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full h-64 md:h-80 bg-transparent text-slate-200 p-3 resize-none focus:outline-none placeholder-slate-500"
      />
    </div>
  );
};

export default TextInput;
