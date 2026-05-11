import React from 'react';
import { useAuth } from '../../contexts/AuthContext';

export const Navbar = () => {
  const { user, rol, ubicacion, logout } = useAuth();

  const isSistemas = ubicacion?.area === 'Sistemas';
  const colorClass = isSistemas ? 'text-sky-600' : 'text-sky-400';

  return (
    <header className="h-24 bg-white/85 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-10 sticky top-0 z-10">
      <div>
        <h3 className="text-slate-800 font-bold text-lg tracking-tight">Gestión de Infraestructura</h3>
        <p className="text-xs text-slate-400 font-medium">Panel de Control Operativo</p>
      </div>
      
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-sm font-bold text-slate-700 leading-none">{user?.nombre}</p>
            <p className={`text-[11px] font-semibold uppercase mt-1 tracking-[0.2em] ${colorClass}`}>{rol?.nombre}</p>
            <p className="text-[10px] text-slate-400 uppercase mt-1">{ubicacion?.nombre}</p>
          </div>
          <div className={`w-12 h-12 bg-gradient-to-br ${isSistemas ? 'from-sky-600 to-sky-700' : 'from-sky-400 to-slate-600'} rounded-2xl flex items-center justify-center text-white font-black shadow-lg shadow-slate-900/10`}>
            {user?.nombre.split(' ').map(n => n[0]).join('')}
          </div>
        </div>
        <button onClick={logout} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 transition">Salir</button>
      </div>
    </header>
  );
};



