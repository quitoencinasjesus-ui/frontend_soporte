import React from 'react';

export const EquiposPage = () => {
  const equipos = [
    { id: 1, nombre: 'Computadora Dr. García', tipo: 'Desktop', usuario: 'Dr. García', ubicacion: 'Consultorio 1', estado: 'Asignado' },
    { id: 2, nombre: 'Laptop Enfermera Ana', tipo: 'Laptop', usuario: 'Enfermera Ana', ubicacion: 'UCI', estado: 'Asignado' },
    { id: 3, nombre: 'Tablet Admisiones', tipo: 'Tablet', usuario: 'Recepción', ubicacion: 'Admisión', estado: 'Disponible' }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight uppercase">Equipos Asignados</h1>
        <p className="text-slate-500 font-bold italic">Gestión de equipos TI asignados a usuarios hospitalarios</p>
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="p-5 text-xs font-black text-slate-400 uppercase tracking-widest">Equipo</th>
              <th className="p-5 text-xs font-black text-slate-400 uppercase tracking-widest">Tipo</th>
              <th className="p-5 text-xs font-black text-slate-400 uppercase tracking-widest">Usuario</th>
              <th className="p-5 text-xs font-black text-slate-400 uppercase tracking-widest">Ubicación</th>
              <th className="p-5 text-xs font-black text-slate-400 uppercase tracking-widest">Estado</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {equipos.map((item) => (
              <tr key={item.id} className="hover:bg-sky-50/40 transition-colors">
                <td className="p-5 font-black text-slate-900">{item.nombre}</td>
                <td className="p-5 text-sm text-slate-600">{item.tipo}</td>
                <td className="p-5 text-sm font-bold text-slate-700">{item.usuario}</td>
                <td className="p-5 text-sm text-slate-500">{item.ubicacion}</td>
                <td className="p-5">
                  <span className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] font-black ${
                    item.estado === 'Asignado' ? 'bg-emerald-100 text-emerald-700' : 'bg-sky-100 text-sky-700'
                  }`}>
                    {item.estado}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};