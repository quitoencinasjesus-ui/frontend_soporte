import React, { useState } from 'react';
import { Soporte, Hardware } from '../types';
import { inventoryService } from '../services/api';

interface SoporteFormProps {
  hardware: Hardware;
  onClose: () => void;
  onSave: () => void;
}

export const SoporteForm: React.FC<SoporteFormProps> = ({ hardware, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    problemaReportado: '',
    diagnosticoTecnico: '',
    solucionAplicada: '',
    estadoEquipo: hardware.estado,
    observaciones: '',
    areaUsuaria: 'Unidad de Estadística e Informática',
    responsable: 'Coordinador TI'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const soporte: Omit<Soporte, 'id'> = {
      hardwareId: hardware.id,
      nombreEquipo: hardware.tipo,
      codigoPatrimonial: hardware.patrimonio,
      marca: hardware.marca,
      modelo: hardware.modelo,
      serie: hardware.serie,
      areaUsuaria: formData.areaUsuaria,
      responsable: formData.responsable,
      problemaReportado: formData.problemaReportado,
      diagnosticoTecnico: formData.diagnosticoTecnico,
      solucionAplicada: formData.solucionAplicada,
      estadoEquipo: formData.estadoEquipo,
      observaciones: formData.observaciones,
      fecha: new Date().toISOString().split('T')[0],
      usuarioId: 1 // Simulado
    };

    inventoryService.addSoporte(soporte, 1);
    onSave();
    onClose();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 animate-in fade-in-up duration-200">
      <div className="bg-white border border-sky-100 rounded-2xl shadow-sky-200 p-8 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <h2 className="text-xl font-manrope font-black text-slate-900 mb-6">Registrar Soporte Técnico</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Información del Equipo - Readonly */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-inter font-bold text-slate-700 mb-1">Nombre del Equipo</label>
              <input type="text" value={hardware.tipo} readOnly className="w-full bg-slate-100 border border-slate-200 p-3 rounded-xl outline-none font-inter" />
            </div>
            <div>
              <label className="block text-sm font-inter font-bold text-slate-700 mb-1">Código Patrimonial</label>
              <input type="text" value={hardware.patrimonio} readOnly className="w-full bg-slate-100 border border-slate-200 p-3 rounded-xl outline-none font-inter" />
            </div>
            <div>
              <label className="block text-sm font-inter font-bold text-slate-700 mb-1">Marca</label>
              <input type="text" value={hardware.marca} readOnly className="w-full bg-slate-100 border border-slate-200 p-3 rounded-xl outline-none font-inter" />
            </div>
            <div>
              <label className="block text-sm font-inter font-bold text-slate-700 mb-1">Modelo</label>
              <input type="text" value={hardware.modelo} readOnly className="w-full bg-slate-100 border border-slate-200 p-3 rounded-xl outline-none font-inter" />
            </div>
            <div>
              <label className="block text-sm font-inter font-bold text-slate-700 mb-1">Serie</label>
              <input type="text" value={hardware.serie} readOnly className="w-full bg-slate-100 border border-slate-200 p-3 rounded-xl outline-none font-inter" />
            </div>
            <div>
              <label className="block text-sm font-inter font-bold text-slate-700 mb-1">Área Usuaria</label>
              <input type="text" name="areaUsuaria" value={formData.areaUsuaria} onChange={handleChange} className="w-full bg-white border border-slate-200 p-3 rounded-xl outline-none font-inter" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-inter font-bold text-slate-700 mb-1">Responsable</label>
            <input type="text" name="responsable" value={formData.responsable} onChange={handleChange} className="w-full bg-white border border-slate-200 p-3 rounded-xl outline-none font-inter" />
          </div>

          <div>
            <label className="block text-sm font-inter font-bold text-slate-700 mb-1">Problema Reportado</label>
            <textarea name="problemaReportado" value={formData.problemaReportado} onChange={handleChange} rows={3} className="w-full bg-white border border-slate-200 p-3 rounded-xl outline-none font-inter" required />
          </div>

          <div>
            <label className="block text-sm font-inter font-bold text-slate-700 mb-1">Diagnóstico Técnico</label>
            <textarea name="diagnosticoTecnico" value={formData.diagnosticoTecnico} onChange={handleChange} rows={3} className="w-full bg-white border border-slate-200 p-3 rounded-xl outline-none font-inter" required />
          </div>

          <div>
            <label className="block text-sm font-inter font-bold text-slate-700 mb-1">Solución Aplicada</label>
            <textarea name="solucionAplicada" value={formData.solucionAplicada} onChange={handleChange} rows={3} className="w-full bg-white border border-slate-200 p-3 rounded-xl outline-none font-inter" required />
          </div>

          <div>
            <label className="block text-sm font-inter font-bold text-slate-700 mb-1">Estado del Equipo</label>
            <select name="estadoEquipo" value={formData.estadoEquipo} onChange={handleChange} className="w-full bg-white border border-slate-200 p-3 rounded-xl outline-none font-inter">
              <option value="Normal">Normal</option>
              <option value="Mantenimiento">Mantenimiento</option>
              <option value="Obsoleto">Obsoleto</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-inter font-bold text-slate-700 mb-1">Observaciones</label>
            <textarea name="observaciones" value={formData.observaciones} onChange={handleChange} rows={2} className="w-full bg-white border border-slate-200 p-3 rounded-xl outline-none font-inter" />
          </div>

          <div className="flex gap-4 pt-4">
            <button type="submit" className="flex-1 bg-sky-600 text-white p-3 rounded-xl font-inter font-bold hover:bg-sky-700 transition-colors">
              Registrar Soporte
            </button>
            <button type="button" onClick={onClose} className="flex-1 bg-slate-200 text-slate-700 p-3 rounded-xl font-inter font-bold hover:bg-slate-300 transition-colors">
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};