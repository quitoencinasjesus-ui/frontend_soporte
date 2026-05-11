import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { inventoryService } from '../../services/api';
import { Hardware } from '../../types';

export const InventoryFormPage = () => {
  const { user } = useAuth();
  const [formData, setFormData] = useState<Partial<Hardware>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (user && formData.tipo && formData.marca && formData.modelo && formData.patrimonio) {
      const newHardware: Hardware = {
        id: 0, // Se asignará en el servicio
        tipo: formData.tipo,
        marca: formData.marca,
        modelo: formData.modelo,
        serie: formData.serie || '',
        patrimonio: formData.patrimonio,
        estado: 'NORMAL',
        ubicacionId: formData.ubicacionId || 1
      };
      inventoryService.addHardware(newHardware, user.id);
      alert('Equipo registrado exitosamente');
      setFormData({});
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="max-w-4xl mx-auto animate-in slide-in-from-bottom-10 duration-700">
      <div className="bg-white p-12 rounded-[3rem] border border-slate-200 shadow-sm">
        <div className="mb-12">
          <h2 className="text-2xl font-black text-slate-900 tracking-tighter uppercase italic">Nuevo Registro Técnico</h2>
          <div className="h-1.5 w-24 bg-sky-600 rounded-full mt-2"></div>
        </div>

        <form className="space-y-8" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Tipo de Equipo</label>
              <input 
                name="tipo"
                type="text" 
                placeholder="Ej. FIREWALL, SERVIDOR" 
                value={formData.tipo || ''}
                onChange={handleChange}
                className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl outline-none focus:ring-4 focus:ring-sky-500/10 focus:border-sky-500 transition-all font-bold text-slate-700" 
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Código Patrimonial</label>
              <input 
                name="patrimonio"
                type="text" 
                placeholder="Código de 4 dígitos" 
                value={formData.patrimonio || ''}
                onChange={handleChange}
                className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl outline-none focus:ring-4 focus:ring-sky-500/10 focus:border-sky-500 transition-all font-mono font-black" 
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Marca</label>
              <input 
                name="marca"
                type="text" 
                placeholder="CISCO, DELL, HP" 
                value={formData.marca || ''}
                onChange={handleChange}
                className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl outline-none text-sm font-bold" 
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Modelo</label>
              <input 
                name="modelo"
                type="text" 
                value={formData.modelo || ''}
                onChange={handleChange}
                className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl outline-none text-sm font-bold" 
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Serie</label>
              <input 
                name="serie"
                type="text" 
                placeholder="Número de serie" 
                value={formData.serie || ''}
                onChange={handleChange}
                className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl outline-none text-sm font-bold" 
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Especificaciones (Procesador/RAM/Storage)</label>
            <textarea 
              name="especificaciones"
              rows={3} 
              placeholder="Detalles técnicos..." 
              value={formData.especificaciones || ''}
              onChange={handleChange}
              className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl outline-none focus:ring-4 focus:ring-sky-500/10 text-sm font-bold resize-none"
            ></textarea>
          </div>

          <button 
            type="submit"
            className="w-full bg-sky-600 text-white p-5 rounded-[20px] font-black text-sm transition-all shadow-2xl hover:bg-sky-700 hover:shadow-sky-200 uppercase tracking-[0.2em] mt-4 italic"
          >
            Guardar en SISTEMA IT - REZOLA
          </button>
        </form>
      </div>
    </div>
  );
};