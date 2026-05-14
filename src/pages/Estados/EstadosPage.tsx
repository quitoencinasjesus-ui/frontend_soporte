import React from 'react';
import { inventoryService } from '../../services/api';
import { EstadoEquipo } from '../../types';

export const EstadosPage = () => {
  const estados: EstadoEquipo[] = inventoryService.getEstados();

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight uppercase">Estados de Equipo</h1>
        <p className="text-slate-500 font-bold italic">Condiciones operativas del parque TI.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {estados.map(estado => (
          <div key={estado.id} className="bg-white border border-slate-200 rounded-[2rem] p-6 shadow-sm hover:shadow-md transition-shadow duration-200">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-black text-slate-900">{estado.nombre}</h2>
              <span className={`inline-flex rounded-full px-3 py-1 text-xs uppercase font-black ${estado.color}`}>{estado.categoria}</span>
            </div>
            <p className="text-sm text-slate-600">{estado.descripcion}</p>
          </div>
        ))}
      </div>
    </div>
  );
};