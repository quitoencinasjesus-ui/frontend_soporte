import React from 'react';

export const DispositivosPage = () => {
  const dispositivos = [
    { id: 1, nombre: 'Switch Core Principal', tipo: 'Switch', ip: '192.168.1.1', estado: 'Online', ubicacion: 'Data Center' },
    { id: 2, nombre: 'Router WAN', tipo: 'Router', ip: '192.168.1.254', estado: 'Online', ubicacion: 'Sala de Servidores' },
    { id: 3, nombre: 'Access Point UCI', tipo: 'WiFi AP', ip: '192.168.2.10', estado: 'Offline', ubicacion: 'UCI' }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight uppercase">Dispositivos de Red</h1>
        <p className="text-slate-500 font-bold italic">Monitoreo y gestión de equipos de red hospitalarios</p>
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="p-5 text-xs font-black text-slate-400 uppercase tracking-widest">Nombre</th>
              <th className="p-5 text-xs font-black text-slate-400 uppercase tracking-widest">Tipo</th>
              <th className="p-5 text-xs font-black text-slate-400 uppercase tracking-widest">IP</th>
              <th className="p-5 text-xs font-black text-slate-400 uppercase tracking-widest">Estado</th>
              <th className="p-5 text-xs font-black text-slate-400 uppercase tracking-widest">Ubicación</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {dispositivos.map((item) => (
              <tr key={item.id} className="hover:bg-sky-50/40 transition-colors">
                <td className="p-5 font-black text-slate-900">{item.nombre}</td>
                <td className="p-5 text-sm text-slate-600">{item.tipo}</td>
                <td className="p-5 text-sm font-bold text-slate-700">{item.ip}</td>
                <td className="p-5">
                  <span className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] font-black ${
                    item.estado === 'Online' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                  }`}>
                    {item.estado}
                  </span>
                </td>
                <td className="p-5 text-sm text-slate-500">{item.ubicacion}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};