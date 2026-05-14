import React, { useMemo, useState } from 'react';
import { inventoryService } from '../../services/api';

export const MovimientosPage = () => {
  const movimientos = inventoryService.getHistorial();
  const usuarios = inventoryService.getUsuarios();
  const hardware = inventoryService.getHardware();
  const [search, setSearch] = useState('');

  const filtered = useMemo(
    () => movimientos.filter(item => {
      const actor = usuarios.find(u => u.id === item.usuarioId)?.nombre || '';
      const device = hardware.find(h => h.id === item.hardwareId)?.tipo || '';
      return [item.accion, item.detalles, actor, device].some(value => value?.toLowerCase().includes(search.toLowerCase()));
    }),
    [search, movimientos, usuarios, hardware]
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight uppercase">Historial de Movimientos</h1>
          <p className="text-slate-500 font-bold italic">Registro operativo de cada acción TI.</p>
        </div>
        <div className="w-full md:w-96">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar acción, usuario o equipo"
            className="w-full bg-white border border-sky-200 px-4 py-3 rounded-2xl outline-none focus:ring-4 focus:ring-sky-500/10 shadow-sm"
          />
        </div>
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="p-5 text-xs font-black text-slate-400 uppercase tracking-widest">Fecha</th>
              <th className="p-5 text-xs font-black text-slate-400 uppercase tracking-widest">Acción</th>
              <th className="p-5 text-xs font-black text-slate-400 uppercase tracking-widest">Usuario</th>
              <th className="p-5 text-xs font-black text-slate-400 uppercase tracking-widest">Equipo</th>
              <th className="p-5 text-xs font-black text-slate-400 uppercase tracking-widest">Detalles</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map(item => {
              const actor = usuarios.find(u => u.id === item.usuarioId)?.nombre || 'Desconocido';
              const device = hardware.find(h => h.id === item.hardwareId)?.tipo || 'No asignado';
              return (
                <tr key={item.id} className="hover:bg-sky-50/40 transition-colors">
                  <td className="p-5 text-sm font-bold text-slate-700">{item.fecha}</td>
                  <td className="p-5 text-sm text-slate-600 uppercase tracking-[0.08em]">{item.accion}</td>
                  <td className="p-5 text-sm text-slate-900 font-black">{actor}</td>
                  <td className="p-5 text-sm text-slate-600">{device}</td>
                  <td className="p-5 text-sm text-slate-500">{item.detalles}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};