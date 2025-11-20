import React from 'react';
import { Profession } from '../types';

interface ProfessionCardProps {
  profession: Profession;
  onClick: (profession: Profession) => void;
  disabled: boolean;
}

export const ProfessionCard: React.FC<ProfessionCardProps> = ({ profession, onClick, disabled }) => {
  return (
    <button
      onClick={() => onClick(profession)}
      disabled={disabled}
      className={`group relative overflow-hidden rounded-xl p-1 transition-all duration-300 
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:scale-[1.02] cursor-pointer'}`}
    >
      {/* Gradient Border Background */}
      <div className={`absolute inset-0 bg-gradient-to-br ${profession.color} opacity-20 group-hover:opacity-100 transition-opacity duration-300`} />
      
      {/* Card Content */}
      <div className="relative h-full w-full bg-slate-900/90 backdrop-blur-sm rounded-lg p-4 flex flex-col items-center text-center border border-slate-700/50 group-hover:border-transparent">
        <div className="text-4xl mb-3 transform group-hover:scale-110 transition-transform duration-300">
          {profession.icon}
        </div>
        
        <h3 className="text-base font-bold text-slate-100 mb-1 leading-tight">
          {profession.title}
        </h3>
        
        <p className="text-xs text-slate-400 line-clamp-2">
          {profession.description}
        </p>
        
        {/* Active Indicator */}
        <div className={`absolute inset-0 bg-gradient-to-br ${profession.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
      </div>
    </button>
  );
};
