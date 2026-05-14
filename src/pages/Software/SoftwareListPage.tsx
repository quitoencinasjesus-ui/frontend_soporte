import React, { useMemo, useState } from 'react';
import { inventoryService } from '../../services/api';

export const SoftwareListPage = () => {
  const softwareList = inventoryService.getSoftware();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');

  const categories = ['Todos', 'Sistema Operativo', 'Oficina', 'Médico', 'Seguridad', 'Base de Datos', 'Redes'];

  const filtered = useMemo(
    () => softwareList.filter(item => {
      const matchesSearch = item.nombre.toLowerCase().includes(search.toLowerCase()) ||
        item.plataforma.toLowerCase().includes(search.toLowerCase()) ||
        item.estado.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = selectedCategory === 'Todos' || item.categoria === selectedCategory;
      return matchesSearch && matchesCategory;
    }),
    [search, softwareList, selectedCategory]
  );

  const totalSoftware = softwareList.length;
  const activos = softwareList.filter(s => s.estado === 'Activo').length;
  const vencidos = softwareList.filter(s => s.estado === 'Vencido').length;
  const proximosVencer = softwareList.filter(s => {
    const vigencia = new Date(s.vigencia);
    const now = new Date();
    const diffTime = vigencia.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 30 && diffDays > 0;
  }).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20 p-6">
      <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-700">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl font-manrope font-extrabold text-slate-900 tracking-tight uppercase">SIGEP-REZOLA | Inventario de Software</h1>
            <p className="text-slate-600 font-inter font-medium mt-2">Gestión integral de plataformas TI hospitalarias</p>
            <div className="flex items-center gap-2 mt-3">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-inter text-slate-500">Sistema actualizado en tiempo real</span>
            </div>
          </div>
          <div className="flex gap-4">
            <button className="bg-sky-600 hover:bg-sky-700 text-white px-6 py-3 rounded-2xl font-inter font-bold uppercase tracking-wide shadow-lg shadow-sky-900/20 transition-all hover:shadow-xl hover:scale-105">
              + Nuevo Software
            </button>
            <button className="bg-slate-800 hover:bg-slate-900 text-white px-6 py-3 rounded-2xl font-inter font-bold uppercase tracking-wide shadow-lg shadow-slate-900/30 transition-all hover:shadow-xl hover:scale-105">
              📊 Exportar
            </button>
          </div>
        </div>

        {/* Estadísticas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white/80 backdrop-blur-sm border border-slate-200/60 rounded-3xl p-6 shadow-lg shadow-slate-900/5 hover:shadow-xl transition-all">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center">
                <span className="text-2xl">📦</span>
              </div>
              <div>
                <p className="text-2xl font-manrope font-black text-slate-900">{totalSoftware}</p>
                <p className="text-sm font-inter text-slate-500">Total Software</p>
              </div>
            </div>
          </div>
          <div className="bg-white/80 backdrop-blur-sm border border-slate-200/60 rounded-3xl p-6 shadow-lg shadow-slate-900/5 hover:shadow-xl transition-all">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center">
                <span className="text-2xl">✅</span>
              </div>
              <div>
                <p className="text-2xl font-manrope font-black text-emerald-600">{activos}</p>
                <p className="text-sm font-inter text-slate-500">Activos</p>
              </div>
            </div>
          </div>
          <div className="bg-white/80 backdrop-blur-sm border border-slate-200/60 rounded-3xl p-6 shadow-lg shadow-slate-900/5 hover:shadow-xl transition-all">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-amber-100 rounded-2xl flex items-center justify-center">
                <span className="text-2xl">⏰</span>
              </div>
              <div>
                <p className="text-2xl font-manrope font-black text-amber-600">{proximosVencer}</p>
                <p className="text-sm font-inter text-slate-500">Próximos a Vencer</p>
              </div>
            </div>
          </div>
          <div className="bg-white/80 backdrop-blur-sm border border-slate-200/60 rounded-3xl p-6 shadow-lg shadow-slate-900/5 hover:shadow-xl transition-all">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-red-100 rounded-2xl flex items-center justify-center">
                <span className="text-2xl">❌</span>
              </div>
              <div>
                <p className="text-2xl font-manrope font-black text-red-600">{vencidos}</p>
                <p className="text-sm font-inter text-slate-500">Vencidos</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filtros y Buscador */}
        <div className="bg-white/60 backdrop-blur-sm border border-slate-200/40 rounded-3xl p-6 shadow-lg">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Buscar por nombre, plataforma o estado..."
                  className="w-full bg-white border border-slate-200 px-4 py-3 pl-12 rounded-2xl outline-none focus:ring-4 focus:ring-sky-500/20 shadow-sm font-inter transition-all"
                />
                <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400">🔍</span>
              </div>
            </div>
            <div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="bg-white border border-slate-200 px-4 py-3 rounded-2xl outline-none focus:ring-4 focus:ring-sky-500/20 shadow-sm font-inter min-w-[200px] transition-all"
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Tabla */}
        <div className="bg-white/80 backdrop-blur-sm border border-slate-200/60 rounded-3xl shadow-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200/60">
                  <th className="p-6 text-xs font-inter font-black text-slate-500 uppercase tracking-widest">Software</th>
                  <th className="p-6 text-xs font-inter font-black text-slate-500 uppercase tracking-widest">Versión</th>
                  <th className="p-6 text-xs font-inter font-black text-slate-500 uppercase tracking-widest">Licencia</th>
                  <th className="p-6 text-xs font-inter font-black text-slate-500 uppercase tracking-widest">Estado</th>
                  <th className="p-6 text-xs font-inter font-black text-slate-500 uppercase tracking-widest">Equipo Asignado</th>
                  <th className="p-6 text-xs font-inter font-black text-slate-500 uppercase tracking-widest">Responsable</th>
                  <th className="p-6 text-xs font-inter font-black text-slate-500 uppercase tracking-widest">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100/60">
                {filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-sky-50/30 transition-colors group">
                    <td className="p-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center text-white font-black text-sm shadow-lg">
                          {item.nombre.charAt(0)}
                        </div>
                        <div>
                          <div className="font-inter font-bold text-slate-900">{item.nombre}</div>
                          <div className="text-xs font-inter text-slate-500 uppercase tracking-wide">{item.plataforma}</div>
                        </div>
                      </div>
                    </td>
                    <td className="p-6">
                      <span className="font-inter font-semibold text-slate-700 bg-slate-100 px-3 py-1 rounded-lg text-sm">
                        {item.version || 'N/A'}
                      </span>
                    </td>
                    <td className="p-6 text-sm font-inter text-slate-600">{item.licencia}</td>
                    <td className="p-6">
                      <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-inter font-bold ${
                        item.estado === 'Activo' 
                          ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' 
                          : item.estado === 'Vencido'
                          ? 'bg-red-100 text-red-700 border border-red-200'
                          : 'bg-amber-100 text-amber-700 border border-amber-200'
                      }`}>
                        {item.estado}
                      </span>
                    </td>
                    <td className="p-6 text-sm font-inter text-slate-600">{item.equipoAsignado || 'No asignado'}</td>
                    <td className="p-6 text-sm font-inter text-slate-600">{item.responsable || 'Sin asignar'}</td>
                    <td className="p-6">
                      <div className="flex gap-2">
                        <button className="p-2 bg-blue-100 hover:bg-blue-200 rounded-lg transition-colors">
                          <span className="text-blue-600 text-sm">✏️</span>
                        </button>
                        <button className="p-2 bg-red-100 hover:bg-red-200 rounded-lg transition-colors">
                          <span className="text-red-600 text-sm">🗑️</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📦</span>
            </div>
            <h3 className="text-lg font-manrope font-bold text-slate-900 mb-2">No se encontraron resultados</h3>
            <p className="text-slate-500 font-inter">Intenta ajustar los filtros de búsqueda</p>
          </div>
        )}
      </div>
    </div>
  );
};