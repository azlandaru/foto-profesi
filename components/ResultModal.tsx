import React from 'react';
import { X, Download, RefreshCw } from 'lucide-react';
import { GeneratedImage } from '../types';

interface ResultModalProps {
  result: GeneratedImage;
  onClose: () => void;
  onRetry: () => void;
}

export const ResultModal: React.FC<ResultModalProps> = ({ result, onClose, onRetry }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 rounded-2xl border border-slate-700 shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-800">
          <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
            Transformation Complete
          </h2>
          <button 
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 flex-1 overflow-y-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            
            {/* Original */}
            <div className="space-y-2">
              <p className="text-sm font-medium text-slate-400 text-center uppercase tracking-wider">Original</p>
              <div className="relative aspect-square rounded-xl overflow-hidden border border-slate-700 shadow-lg">
                <img 
                  src={result.originalImage} 
                  alt="Original" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Generated */}
            <div className="space-y-2">
              <p className="text-sm font-medium text-blue-400 text-center uppercase tracking-wider animate-pulse">
                {result.professionId}
              </p>
              <div className="relative aspect-square rounded-xl overflow-hidden border-2 border-blue-500/50 shadow-blue-500/20 shadow-2xl">
                <img 
                  src={result.generatedImage} 
                  alt="Generated Profession" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-6 border-t border-slate-800 bg-slate-900/50 flex flex-col sm:flex-row gap-4 justify-end">
           <button
            onClick={onRetry}
            className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold transition-all border border-slate-600"
          >
            <RefreshCw size={20} />
            Try Another Profession
          </button>
          
          <a 
            href={result.generatedImage} 
            download={`proforma-${result.professionId}-${Date.now()}.png`}
            className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold shadow-lg shadow-blue-500/25 transition-all transform hover:-translate-y-0.5"
          >
            <Download size={20} />
            Download Result
          </a>
        </div>
      </div>
    </div>
  );
};
