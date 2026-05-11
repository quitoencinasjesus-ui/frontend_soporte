import React from 'react';
import { Card } from '../../components/ui/Card';
import { useAuth } from '../../contexts/AuthContext';

export const DashboardPage = () => {
  const { user, ubicacion, rol } = useAuth();

  if (rol?.nombre === 'Administrador TI') {
    return (
      <div className="space-y-8 animate-in fade-in duration-700">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-manrope font-black text-slate-900 tracking-tighter uppercase">Panel de Control Administrativo</h1>
            <p className="text-slate-500 font-inter font-bold italic">SISTEMA IT - REZOLA | {user?.nombre} - {ubicacion?.nombre} | Hospital Regional Rezola | Ing. Oscar Palomino Garcia</p>
          </div>
          <div className="bg-sky-600 text-white px-4 py-2 rounded-xl text-[10px] font-inter font-black uppercase tracking-widest shadow-lg shadow-sky-200">
            Actualizado: Mayo 2026
          </div>
        </div>

        {/* Cards basadas en tu Excel de SOFTWARE */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card title="Licencias Win/Linux" value="250" icon="🪟" trend="Vigente (Win 11)" />
          <Card title="MS Office / Libre" value="250" icon="📊" trend="Estado: Agotado" />
          <Card title="SIAF / SIGA" value="2026" icon="🏛️" trend="Sistemas MEF OK" />
          <Card title="Firma Digital" value="180" icon="✍️" trend="SINADEF / PIER" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm">
            <h2 className="text-sm font-inter font-black text-slate-400 uppercase tracking-widest mb-6">Sistemas de Gestión</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <span className="font-inter font-bold text-slate-700">SISGEDO (Gestión Documental)</span>
                <span className="text-[10px] font-inter bg-sky-100 text-sky-600 px-2 py-1 rounded-md font-black italic">REGIONAL</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <span className="font-inter font-bold text-slate-700">RENOXI (Centro Quirúrgico)</span>
                <span className="text-[10px] font-inter bg-green-100 text-green-600 px-2 py-1 rounded-md font-black italic">MINSA</span>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 p-8 rounded-[2rem] shadow-xl border border-slate-800">
            <h2 className="text-sm font-inter font-black text-sky-400 uppercase tracking-widest mb-6">Seguridad Perimetral</h2>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-sky-500/20 rounded-xl flex items-center justify-center text-2xl">🛡️</div>
              <div>
                <p className="text-white font-manrope font-black text-lg italic tracking-tight">SOPHOS Firewall</p>
                <p className="text-slate-400 text-xs font-inter font-bold uppercase">Estado: 2 Licencias Vigentes</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (rol?.nombre === 'Técnico de Soporte y Redes') {
    return (
      <div className="space-y-8 animate-in fade-in duration-700">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tighter uppercase">Panel de Soporte Técnico</h1>
            <p className="text-slate-500 font-bold italic">Bienvenido {user?.nombre} | Área: {ubicacion?.nombre} | Técnico de Soporte y Redes</p>
          </div>
          <div className="bg-emerald-600 text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-emerald-200">
            Técnico Activo
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card title="Incidencias Activas" value="3" icon="🚨" trend="2 Alta Prioridad" />
          <Card title="Equipos Asignados" value="45" icon="💼" trend="Todos operativos" />
          <Card title="Dispositivos Red" value="12" icon="🔌" trend="11 Online" />
          <Card title="Soportes Hoy" value="8" icon="🔧" trend="5 Resueltos" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm">
            <h2 className="text-sm font-inter font-black text-slate-400 uppercase tracking-widest mb-6">Incidencias Recientes</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-rose-50 rounded-2xl border border-rose-100">
                <span className="font-inter font-bold text-slate-700">Falla servidor emergencias</span>
                <span className="text-[10px] font-inter bg-rose-100 text-rose-600 px-2 py-1 rounded-md font-black">ALTA</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-amber-50 rounded-2xl border border-amber-100">
                <span className="font-inter font-bold text-slate-700">WiFi inestable UCI</span>
                <span className="text-[10px] font-inter bg-amber-100 text-amber-600 px-2 py-1 rounded-md font-black">MEDIA</span>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 p-8 rounded-[2rem] shadow-xl border border-slate-800">
            <h2 className="text-sm font-inter font-black text-emerald-400 uppercase tracking-widest mb-6">Estado de Red</h2>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center text-2xl">🌐</div>
              <div>
                <p className="text-white font-manrope font-black text-lg italic tracking-tight">Red Hospitalaria</p>
                <p className="text-slate-400 text-xs font-inter font-bold uppercase">95% Dispositivos Online</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="text-center py-20">
      <h1 className="text-2xl font-manrope font-black text-slate-900">Rol no reconocido</h1>
      <p className="text-slate-500 font-inter">Contacte al administrador del sistema.</p>
    </div>
  );
};