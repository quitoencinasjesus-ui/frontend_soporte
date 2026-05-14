import React from 'react';

export const ConfiguracionPage = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight uppercase">Configuración del Sistema</h1>
        <p className="text-slate-500 font-bold italic">Parámetros y ajustes generales del sistema TI</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="bg-white border border-slate-200 rounded-[2rem] p-6 shadow-sm">
          <h3 className="text-xl font-black text-slate-900 mb-4">Configuración General</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-700">Notificaciones automáticas</span>
              <div className="w-12 h-6 bg-sky-600 rounded-full relative">
                <div className="w-5 h-5 bg-white rounded-full absolute top-0.5 left-0.5"></div>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-700">Backup automático</span>
              <div className="w-12 h-6 bg-slate-300 rounded-full relative">
                <div className="w-5 h-5 bg-white rounded-full absolute top-0.5 right-0.5"></div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-[2rem] p-6 shadow-sm">
          <h3 className="text-xl font-black text-slate-900 mb-4">Seguridad</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-700">Autenticación de dos factores</span>
              <div className="w-12 h-6 bg-emerald-600 rounded-full relative">
                <div className="w-5 h-5 bg-white rounded-full absolute top-0.5 left-0.5"></div>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-700">Logs de auditoría</span>
              <div className="w-12 h-6 bg-sky-600 rounded-full relative">
                <div className="w-5 h-5 bg-white rounded-full absolute top-0.5 left-0.5"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};