import React, { useMemo, useState } from 'react';
import { inventoryService } from '../../services/api';
import { Ubicacion, Hardware } from '../../types';

export const UbicacionesPage = () => {
  const ubicaciones: Ubicacion[] = inventoryService.getUbicaciones();
  const hardware: Hardware[] = inventoryService.getHardware();
  const [search, setSearch] = useState('');

  const filtered = useMemo(
    () => ubicaciones.filter(item => item.nombre.toLowerCase().includes(search.toLowerCase()) || item.area.toLowerCase().includes(search.toLowerCase())),
    [search, ubicaciones]
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight uppercase">Ubicaciones</h1>
          <p className="text-slate-500 font-bold italic">Zonas y sedes del hospital conectadas al soporte TI.</p>
        </div>
        <div className="w-full md:w-96">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar ubicación o área"
            className="w-full bg-white border border-sky-200 px-4 py-3 rounded-2xl outline-none focus:ring-4 focus:ring-sky-500/10 shadow-sm"
          />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {filtered.map(item => {
          const assigned = hardware.filter(h => h.ubicacionId === item.id).length;
          return (
            <div key={item.id} className="bg-white border border-slate-200 rounded-[2rem] p-6 shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-black text-slate-900">{item.nombre}</h2>
                <span className="text-xs uppercase font-black tracking-[0.2em] text-slate-500">{item.area}</span>
              </div>
              <p className="text-sm text-slate-600 mb-4">{item.descripcion}</p>
              <div className="inline-flex items-center rounded-full bg-sky-50 px-3 py-1 text-xs font-black text-sky-700">
                {assigned} equipos asignados
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};