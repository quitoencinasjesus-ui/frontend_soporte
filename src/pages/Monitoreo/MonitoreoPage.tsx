import React from 'react';

export const MonitoreoPage = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight uppercase">Monitoreo de Red</h1>
        <p className="text-slate-500 font-bold italic">Estado en tiempo real de la infraestructura de red hospitalaria</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <div className="bg-white border border-slate-200 rounded-[2rem] p-6 shadow-sm text-center">
          <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">🌐</span>
          </div>
          <h3 className="text-lg font-black text-slate-900 mb-2">Red Principal</h3>
          <p className="text-sm text-emerald-600 font-bold">ONLINE</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-[2rem] p-6 shadow-sm text-center">
          <div className="w-16 h-16 bg-sky-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">🖥️</span>
          </div>
          <h3 className="text-lg font-black text-slate-900 mb-2">Servidores</h3>
          <p className="text-sm text-sky-600 font-bold">98% UP</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-[2rem] p-6 shadow-sm text-center">
          <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">🔌</span>
          </div>
          <h3 className="text-lg font-black text-slate-900 mb-2">Switches</h3>
          <p className="text-sm text-amber-600 font-bold">95% UP</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-[2rem] p-6 shadow-sm text-center">
          <div className="w-16 h-16 bg-rose-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">🚨</span>
          </div>
          <h3 className="text-lg font-black text-slate-900 mb-2">Alertas</h3>
          <p className="text-sm text-rose-600 font-bold">2 ACTIVAS</p>
        </div>
      </div>
    </div>
  );
};