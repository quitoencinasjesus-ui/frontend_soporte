import React from 'react';
import { inventoryService } from '../../services/api';

export const RolesPage = () => {
  const roles = inventoryService.getRoles();

  const descriptions: Record<string, string> = {
    Administrador: 'Acceso total al panel, usuarios y configuración.',
    Usuario: 'Acceso operativo a inventario y registros.'
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight uppercase">Roles</h1>
        <p className="text-slate-500 font-bold italic">Definición de perfiles y permisos.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {roles.map(role => (
          <div key={role.id} className="bg-white border border-slate-200 rounded-[2rem] p-6 shadow-sm hover:shadow-md transition-shadow duration-200">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-black text-slate-900">{role.nombre}</h2>
              <span className="text-xs uppercase font-black tracking-[0.2em] text-sky-600">ROL {role.id}</span>
            </div>
            <p className="text-sm text-slate-600">{descriptions[role.nombre] || 'Perfil de acceso corporativo.'}</p>
          </div>
        ))}
      </div>
    </div>
  );
};