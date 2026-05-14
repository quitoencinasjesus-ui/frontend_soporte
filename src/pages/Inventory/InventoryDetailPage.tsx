import React from 'react';

export const InventoryListPage = () => {
  // Datos reales de tu Excel de HARDWARE
  const hardwareList = [
    { id: 1, tipo: 'FIREWALL', desc: 'FPR-1140', marca: 'CISCO', serie: 'JMX2334X0W0', patrimonio: '3834', estado: 'NORMAL' },
    { id: 2, tipo: 'CONTROLADOR INAL.', desc: '3504', marca: 'CISCO', serie: 'FCW2331M070', patrimonio: '3781', estado: 'NORMAL' },
    { id: 3, tipo: 'GRABADOR CCTV (NVR)', desc: 'XRN-3010A', marca: 'WISENET', serie: 'ZM2Z6V4M600017V', patrimonio: '3780', estado: 'NORMAL' },
    { id: 4, tipo: 'GRABADOR NVR', desc: 'DS-7616NI-Q2', marca: 'HIKVISION', serie: 'D83810276', patrimonio: '3779', estado: 'NORMAL' },
    { id: 5, tipo: 'SERVIDOR TELEFONIA', desc: 'UCS C220 M5SX', marca: 'CISCO', serie: 'WZP2...', patrimonio: '3779', estado: 'NORMAL' },
  ];

  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight uppercase">SIGEP-REZOLA | Detalle de Hardware</h1>
          <p className="text-sm text-slate-500 font-bold italic">Área responsable: INFORMATICA</p>
        </div>
        <button className="bg-slate-900 text-white px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-600 transition-all shadow-xl shadow-slate-200">
          + Registrar Equipo
        </button>
      </div>

      <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/50 border-b border-slate-200">
              <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Equipo / Marca</th>
              <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Modelo / Serie</th>
              <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Cód. Patrimonial</th>
              <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Estado</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {hardwareList.map((item) => (
              <tr key={item.id} className="hover:bg-indigo-50/30 transition-colors group">
                <td className="p-6">
                  <div className="text-sm font-black text-slate-800">{item.tipo}</div>
                  <div className="text-[10px] font-bold text-indigo-500 uppercase italic">{item.marca}</div>
                </td>
                <td className="p-6">
                  <div className="text-sm text-slate-600 font-bold">{item.desc}</div>
                  <div className="text-[11px] font-mono text-slate-400 uppercase tracking-tighter">{item.serie}</div>
                </td>
                <td className="p-6 text-sm font-mono text-slate-500 font-black tracking-widest">{item.patrimonio}</td>
                <td className="p-6">
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-lg text-[9px] font-black uppercase italic">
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