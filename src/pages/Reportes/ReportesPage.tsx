import React from 'react';

export const ReportesPage = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight uppercase">Reportes del Sistema</h1>
        <p className="text-slate-500 font-bold italic">Análisis y estadísticas del parque TI hospitalario</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div className="bg-white border border-slate-200 rounded-[2rem] p-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="w-12 h-12 bg-sky-100 rounded-2xl flex items-center justify-center mb-4">
            <span className="text-2xl">📊</span>
          </div>
          <h3 className="text-lg font-black text-slate-900 mb-2">Inventario General</h3>
          <p className="text-sm text-slate-600">Resumen completo del hardware y software registrado.</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-[2rem] p-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center mb-4">
            <span className="text-2xl">📈</span>
          </div>
          <h3 className="text-lg font-black text-slate-900 mb-2">Uso de Recursos</h3>
          <p className="text-sm text-slate-600">Estadísticas de utilización de equipos y licencias.</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-[2rem] p-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="w-12 h-12 bg-amber-100 rounded-2xl flex items-center justify-center mb-4">
            <span className="text-2xl">🚨</span>
          </div>
          <h3 className="text-lg font-black text-slate-900 mb-2">Incidencias</h3>
          <p className="text-sm text-slate-600">Historial de problemas y resoluciones.</p>
        </div>
      </div>
    </div>
  );
};