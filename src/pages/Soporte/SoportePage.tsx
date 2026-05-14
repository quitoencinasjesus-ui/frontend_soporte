import React, { useState } from 'react';
import { FichaBaja } from '../../components/FichaBaja';

export const SoportePage = () => {
  const [showFichaBaja, setShowFichaBaja] = useState(false);

  return (
    <>
      {showFichaBaja ? (
        <FichaBaja onClose={() => setShowFichaBaja(false)} />
      ) : (
        <div className="space-y-8 animate-in fade-in duration-700">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight uppercase">Soporte Técnico</h1>
            <p className="text-slate-500 font-bold italic">Herramientas y recursos para asistencia técnica hospitalaria</p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="bg-white border border-slate-200 rounded-[2rem] p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer hover:border-sky-300" onClick={() => setShowFichaBaja(true)}>
              <div className="w-12 h-12 bg-red-100 rounded-2xl flex items-center justify-center mb-4">
                <span className="text-2xl">📋</span>
              </div>
              <h3 className="text-lg font-black text-slate-900 mb-2">Ficha de Baja</h3>
              <p className="text-sm text-slate-600">Generar formato administrativo para baja de bienes con firmas y documentación.</p>
              <div className="mt-4 text-xs font-bold text-sky-600">Hacer clic para abrir →</div>
            </div>

            <div className="bg-white border border-slate-200 rounded-[2rem] p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-sky-100 rounded-2xl flex items-center justify-center mb-4">
                <span className="text-2xl">🔧</span>
              </div>
              <h3 className="text-lg font-black text-slate-900 mb-2">Diagnóstico</h3>
              <p className="text-sm text-slate-600">Herramientas de diagnóstico para equipos y redes.</p>
            </div>

            <div className="bg-white border border-slate-200 rounded-[2rem] p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center mb-4">
                <span className="text-2xl">📞</span>
              </div>
              <h3 className="text-lg font-black text-slate-900 mb-2">Soporte Remoto</h3>
              <p className="text-sm text-slate-600">Conexión remota para asistencia técnica.</p>
            </div>

            <div className="bg-white border border-slate-200 rounded-[2rem] p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-amber-100 rounded-2xl flex items-center justify-center mb-4">
                <span className="text-2xl">📚</span>
              </div>
              <h3 className="text-lg font-black text-slate-900 mb-2">Base de Conocimiento</h3>
              <p className="text-sm text-slate-600">Documentación y guías de resolución.</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};