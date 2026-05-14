import React from 'react';

export const IncidenciasPage = () => {
  const incidencias = [
    { id: 1, titulo: 'Falla en servidor de emergencias', prioridad: 'Alta', estado: 'En proceso', fecha: '2026-05-11' },
    { id: 2, titulo: 'Conexión WiFi inestable en UCI', prioridad: 'Media', estado: 'Resuelta', fecha: '2026-05-10' },
    { id: 3, titulo: 'Impresora no responde en admisión', prioridad: 'Baja', estado: 'Pendiente', fecha: '2026-05-09' }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight uppercase">Incidencias</h1>
          <p className="text-slate-500 font-bold italic">Gestión de problemas técnicos reportados</p>
        </div>
        <button className="bg-sky-600 text-white px-6 py-3 rounded-2xl font-bold hover:bg-sky-700 transition">
          Nueva Incidencia
        </button>
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="p-5 text-xs font-black text-slate-400 uppercase tracking-widest">ID</th>
              <th className="p-5 text-xs font-black text-slate-400 uppercase tracking-widest">Título</th>
              <th className="p-5 text-xs font-black text-slate-400 uppercase tracking-widest">Prioridad</th>
              <th className="p-5 text-xs font-black text-slate-400 uppercase tracking-widest">Estado</th>
              <th className="p-5 text-xs font-black text-slate-400 uppercase tracking-widest">Fecha</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {incidencias.map((item) => (
              <tr key={item.id} className="hover:bg-sky-50/40 transition-colors">
                <td className="p-5 font-black text-slate-900">#{item.id}</td>
                <td className="p-5 text-sm text-slate-600">{item.titulo}</td>
                <td className="p-5">
                  <span className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] font-black ${
                    item.prioridad === 'Alta' ? 'bg-rose-100 text-rose-700' :
                    item.prioridad === 'Media' ? 'bg-amber-100 text-amber-700' :
                    'bg-slate-100 text-slate-700'
                  }`}>
                    {item.prioridad}
                  </span>
                </td>
                <td className="p-5">
                  <span className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] font-black ${
                    item.estado === 'Resuelta' ? 'bg-emerald-100 text-emerald-700' :
                    item.estado === 'En proceso' ? 'bg-sky-100 text-sky-700' :
                    'bg-slate-100 text-slate-700'
                  }`}>
                    {item.estado}
                  </span>
                </td>
                <td className="p-5 text-sm font-bold text-slate-700">{item.fecha}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};