import React, { useMemo, useState } from 'react';
import { inventoryService } from '../../services/api';

export const UsuariosPage = () => {
  const usuarios = inventoryService.getUsuarios();
  const roles = inventoryService.getRoles();
  const ubicaciones = inventoryService.getUbicaciones();
  const [search, setSearch] = useState('');

  const filtered = useMemo(
    () => usuarios.filter(usuario =>
      usuario.nombre.toLowerCase().includes(search.toLowerCase()) ||
      usuario.email.toLowerCase().includes(search.toLowerCase())
    ),
    [search, usuarios]
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight uppercase">Usuarios TI</h1>
          <p className="text-slate-500 font-bold italic">Gestión de identidades internas</p>
        </div>
        <div className="w-full md:w-96">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar usuario o email"
            className="w-full bg-white border border-sky-200 px-4 py-3 rounded-2xl outline-none focus:ring-4 focus:ring-sky-500/10 shadow-sm"
          />
        </div>
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="p-5 text-xs font-black text-slate-400 uppercase tracking-widest">Nombre</th>
              <th className="p-5 text-xs font-black text-slate-400 uppercase tracking-widest">Email</th>
              <th className="p-5 text-xs font-black text-slate-400 uppercase tracking-widest">Rol</th>
              <th className="p-5 text-xs font-black text-slate-400 uppercase tracking-widest">Ubicación</th>
              <th className="p-5 text-xs font-black text-slate-400 uppercase tracking-widest">Estado</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((item) => {
              const rol = roles.find(r => r.id === item.rolId)?.nombre || 'Sin rol';
              const ubicacion = ubicaciones.find(u => u.id === item.ubicacionId)?.nombre || 'Sin ubicación';
              return (
                <tr key={item.id} className="hover:bg-sky-50/40 transition-colors">
                  <td className="p-5 font-black text-slate-900">{item.nombre}</td>
                  <td className="p-5 text-sm text-slate-600">{item.email}</td>
                  <td className="p-5 text-sm font-bold text-slate-700">{rol}</td>
                  <td className="p-5 text-sm text-slate-500">{ubicacion}</td>
                  <td className="p-5">
                    <span className="inline-flex items-center rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-black text-emerald-700 uppercase">Activo</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};