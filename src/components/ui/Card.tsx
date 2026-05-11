import React from 'react';

// Definimos qué datos necesita recibir la Card
interface CardProps {
  title: string;
  value: string | number;
  icon?: string; // El icono es opcional
  trend?: string; // Por si quieres poner " +5% este mes"
}

export const Card = ({ title, value, icon, trend }: CardProps) => {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-sky-200 transition-shadow duration-200 border-l-4 border-l-sky-400">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm font-bold text-slate-500 uppercase tracking-wider">
            {title}
          </p>
          <h3 className="text-3xl font-black text-slate-800 mt-2 tracking-tight">
            {value}
          </h3>
          
          {trend && (
            <p className="text-xs font-bold text-sky-500 mt-2 flex items-center gap-1">
              <span>↑</span> {trend}
            </p>
          )}
        </div>

        {icon && (
          <div className="w-12 h-12 bg-sky-50 rounded-xl flex items-center justify-center text-2xl shadow-inner text-sky-600">
            {icon}
          </div>
        )}
      </div>
    </div>
  );
};