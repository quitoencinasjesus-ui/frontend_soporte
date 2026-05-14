import React, { useState } from 'react';
// 1. Importamos el servicio desde tu archivo api.ts
import { inventoryService } from '../../services/api'; 
import { SoporteForm } from '../../components/SoporteForm';
import { SoporteFicha } from '../../components/SoporteFicha';
import { Hardware, Soporte } from '../../types'; 

export const InventoryListPage = () => {
  // 2. Traemos la data real del Hospital usando el servicio
  const hardwareList = inventoryService.getHardware();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedHardware, setSelectedHardware] = useState<Hardware | null>(null);
  const [isSoporteModalOpen, setIsSoporteModalOpen] = useState(false);
  const [isFichaModalOpen, setIsFichaModalOpen] = useState(false);
  const [selectedSoporte, setSelectedSoporte] = useState<Soporte | null>(null);

  const categories = ['Todos', 'PC', 'Laptop', 'Impresora', 'Switch', 'Router', 'Equipo de Red', 'Dispositivo Tecnológico'];

  const handleRegistrarSoporte = (hardware: Hardware) => {
    setSelectedHardware(hardware);
    setIsSoporteModalOpen(true);
  };

  const handleGenerarFicha = (hardware: Hardware) => {
    const soportes = inventoryService.getSoporteByHardware(hardware.id);
    if (soportes.length > 0) {
      setSelectedSoporte(soportes[soportes.length - 1]); // Último soporte
      setIsFichaModalOpen(true);
    } else {
      alert('No hay registros de soporte para este equipo.');
    }
  };

  const handleSoporteSaved = () => {
    // Forzar re-render actualizando el estado
    setSearchTerm(searchTerm);
  };

  const filteredList = hardwareList.filter(item => {
    const matchesSearch = item.patrimonio.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Todos' || item.tipo.toLowerCase().includes(selectedCategory.toLowerCase());
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-manrope font-extrabold text-slate-900 tracking-tight uppercase">SIGEP-REZOLA | Inventario de Hardware</h1>
          <p className="text-sm font-inter text-slate-500 font-bold italic">Área responsable: INFORMÁTICA</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-sky-600 text-white px-6 py-3 rounded-2xl font-inter font-black text-xs uppercase tracking-widest hover:bg-sky-700 transition-all shadow-xl shadow-sky-200"
        >
          + Registrar Equipo
        </button>
      </div>

      {/* Filtros */}
      <div className="flex gap-4 mb-6">
        <div className="flex-1">
          <input
            type="text"
            placeholder="Buscar por Código Patrimonial..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white border border-sky-200 p-4 rounded-2xl outline-none focus:ring-4 focus:ring-sky-500/10 text-sm font-inter font-bold shadow-sm"
          />
        </div>
        <div>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-white border border-sky-200 p-4 rounded-2xl outline-none focus:ring-4 focus:ring-sky-500/10 text-sm font-inter font-bold shadow-sm min-w-[200px]"
          >
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/50 border-b border-slate-200">
              <th className="p-6 text-[10px] font-inter font-black text-slate-400 uppercase tracking-widest">Equipo / Marca</th>
              <th className="p-6 text-[10px] font-inter font-black text-slate-400 uppercase tracking-widest">Modelo / Serie</th>
              <th className="p-6 text-[10px] font-inter font-black text-slate-400 uppercase tracking-widest">Cód. Patrimonial</th>
              <th className="p-6 text-[10px] font-inter font-black text-slate-400 uppercase tracking-widest">Estado</th>
              <th className="p-6 text-[10px] font-inter font-black text-slate-400 uppercase tracking-widest">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredList.map((item) => (
              <tr key={item.id} className="hover:bg-sky-50/30 transition-colors group">
                <td className="p-6">
                  {/* Nota: Usamos item.tipo y item.marca del servicio */}
                  <div className="text-sm font-inter font-black text-slate-800">{item.tipo}</div>
                  <div className="text-[10px] font-inter font-bold text-sky-500 uppercase italic">{item.marca}</div>
                </td>
                <td className="p-6">
                  {/* Nota: Usamos item.modelo y item.serie del servicio */}
                  <div className="text-sm font-inter text-slate-600 font-bold">{item.modelo}</div>
                  <div className="text-[11px] font-inter font-mono text-slate-400 uppercase tracking-tighter">{item.serie}</div>
                </td>
                <td className="p-6 text-sm font-inter font-mono text-slate-500 font-black tracking-widest">{item.patrimonio}</td>
                <td className="p-6">
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-lg text-[9px] font-inter font-black uppercase italic">
                    {item.estado}
                  </span>
                </td>
                <td className="p-6">
                  <div className="flex gap-2">
                    <button 
                      onClick={() => handleRegistrarSoporte(item)}
                      className="bg-blue-600 text-white px-3 py-1 rounded text-xs font-inter font-bold hover:bg-blue-700 transition-colors"
                    >
                      Registrar Soporte
                    </button>
                    <button 
                      onClick={() => handleGenerarFicha(item)}
                      className="bg-green-600 text-white px-3 py-1 rounded text-xs font-inter font-bold hover:bg-green-700 transition-colors"
                    >
                      Generar Ficha
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal para Registrar Equipo */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 animate-in fade-in-up duration-200">
          <div className="bg-white border border-sky-100 rounded-2xl shadow-sky-200 p-8 max-w-md w-full mx-4">
            <h2 className="text-lg font-manrope font-black text-slate-900 mb-4">Registrar Nuevo Equipo</h2>
            <form className="space-y-4">
              <input type="text" placeholder="Tipo" className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl outline-none font-inter" />
              <input type="text" placeholder="Marca" className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl outline-none font-inter" />
              <input type="text" placeholder="Modelo" className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl outline-none font-inter" />
              <input type="text" placeholder="Serie" className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl outline-none font-inter" />
              <input type="text" placeholder="Patrimonio" className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl outline-none font-inter" />
              <button type="submit" className="w-full bg-sky-600 text-white p-3 rounded-xl font-inter font-bold hover:bg-sky-700 transition-colors">
                Guardar
              </button>
            </form>
            <button onClick={() => setIsModalOpen(false)} className="mt-4 text-sky-600 hover:text-sky-800 font-inter">Cerrar</button>
          </div>
        </div>
      )}

      {/* Modal para Soporte */}
      {isSoporteModalOpen && selectedHardware && (
        <SoporteForm 
          hardware={selectedHardware} 
          onClose={() => setIsSoporteModalOpen(false)} 
          onSave={handleSoporteSaved} 
        />
      )}

      {/* Modal para Ficha */}
      {isFichaModalOpen && selectedSoporte && (
        <SoporteFicha 
          soporte={selectedSoporte} 
          onClose={() => setIsFichaModalOpen(false)} 
        />
      )}
    </div>
  );
};