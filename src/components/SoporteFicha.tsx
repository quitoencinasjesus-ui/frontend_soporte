import React from 'react';
import { Soporte } from '../types';

interface SoporteFichaProps {
  soporte: Soporte;
  onClose: () => void;
}

export const SoporteFicha: React.FC<SoporteFichaProps> = ({ soporte, onClose }) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 animate-in fade-in-up duration-200">
      <div className="bg-white border border-sky-100 rounded-2xl shadow-sky-200 p-8 max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto print:shadow-none print:border-none print:p-0">
        {/* Encabezado Institucional */}
        <div className="text-center mb-8 print:mb-6">
          <h1 className="text-2xl font-manrope font-black text-slate-900 uppercase tracking-wider">HOSPITAL REZOLA CAÑETE</h1>
          <h2 className="text-lg font-inter font-bold text-sky-600 mt-2">Unidad de Estadística e Informática</h2>
          <h3 className="text-md font-inter font-bold text-slate-700 mt-1">Ficha Técnica de Soporte</h3>
          <div className="border-b-2 border-sky-600 mt-4"></div>
        </div>

        {/* Información del Equipo */}
        <div className="mb-6">
          <h4 className="text-lg font-manrope font-black text-slate-800 mb-4 uppercase tracking-wide">Información del Equipo</h4>
          <table className="w-full border-collapse border border-slate-300 print:border print:border-slate-400">
            <tbody>
              <tr>
                <td className="border border-slate-300 p-3 font-inter font-bold bg-slate-50 print:bg-white">Nombre del Equipo:</td>
                <td className="border border-slate-300 p-3 font-inter">{soporte.nombreEquipo}</td>
                <td className="border border-slate-300 p-3 font-inter font-bold bg-slate-50 print:bg-white">Código Patrimonial:</td>
                <td className="border border-slate-300 p-3 font-inter font-mono">{soporte.codigoPatrimonial}</td>
              </tr>
              <tr>
                <td className="border border-slate-300 p-3 font-inter font-bold bg-slate-50 print:bg-white">Marca:</td>
                <td className="border border-slate-300 p-3 font-inter">{soporte.marca}</td>
                <td className="border border-slate-300 p-3 font-inter font-bold bg-slate-50 print:bg-white">Modelo:</td>
                <td className="border border-slate-300 p-3 font-inter">{soporte.modelo}</td>
              </tr>
              <tr>
                <td className="border border-slate-300 p-3 font-inter font-bold bg-slate-50 print:bg-white">Serie:</td>
                <td className="border border-slate-300 p-3 font-inter font-mono">{soporte.serie}</td>
                <td className="border border-slate-300 p-3 font-inter font-bold bg-slate-50 print:bg-white">Área Usuaria:</td>
                <td className="border border-slate-300 p-3 font-inter">{soporte.areaUsuaria}</td>
              </tr>
              <tr>
                <td className="border border-slate-300 p-3 font-inter font-bold bg-slate-50 print:bg-white">Responsable:</td>
                <td colSpan={3} className="border border-slate-300 p-3 font-inter">{soporte.responsable}</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Detalles del Soporte */}
        <div className="mb-6">
          <h4 className="text-lg font-manrope font-black text-slate-800 mb-4 uppercase tracking-wide">Detalles del Soporte</h4>
          <table className="w-full border-collapse border border-slate-300 print:border print:border-slate-400">
            <tbody>
              <tr>
                <td className="border border-slate-300 p-3 font-inter font-bold bg-slate-50 print:bg-white align-top">Problema Reportado:</td>
                <td className="border border-slate-300 p-3 font-inter">{soporte.problemaReportado}</td>
              </tr>
              <tr>
                <td className="border border-slate-300 p-3 font-inter font-bold bg-slate-50 print:bg-white align-top">Diagnóstico Técnico:</td>
                <td className="border border-slate-300 p-3 font-inter">{soporte.diagnosticoTecnico}</td>
              </tr>
              <tr>
                <td className="border border-slate-300 p-3 font-inter font-bold bg-slate-50 print:bg-white align-top">Solución Aplicada:</td>
                <td className="border border-slate-300 p-3 font-inter">{soporte.solucionAplicada}</td>
              </tr>
              <tr>
                <td className="border border-slate-300 p-3 font-inter font-bold bg-slate-50 print:bg-white">Estado del Equipo:</td>
                <td className="border border-slate-300 p-3 font-inter font-bold">{soporte.estadoEquipo}</td>
              </tr>
              <tr>
                <td className="border border-slate-300 p-3 font-inter font-bold bg-slate-50 print:bg-white align-top">Observaciones:</td>
                <td className="border border-slate-300 p-3 font-inter">{soporte.observaciones || 'Sin observaciones'}</td>
              </tr>
              <tr>
                <td className="border border-slate-300 p-3 font-inter font-bold bg-slate-50 print:bg-white">Fecha:</td>
                <td className="border border-slate-300 p-3 font-inter">{new Date(soporte.fecha).toLocaleDateString('es-ES')}</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Sección de Firmas */}
        <div className="mb-8">
          <h4 className="text-lg font-manrope font-black text-slate-800 mb-4 uppercase tracking-wide">Firmas</h4>
          <div className="grid grid-cols-2 gap-8">
            <div className="text-center">
              <div className="border-b border-slate-400 pb-8 mb-2"></div>
              <p className="font-inter font-bold text-sm">Técnico Responsable</p>
              <p className="font-inter text-xs text-slate-600">{soporte.responsable}</p>
            </div>
            <div className="text-center">
              <div className="border-b border-slate-400 pb-8 mb-2"></div>
              <p className="font-inter font-bold text-sm">Usuario/Área</p>
              <p className="font-inter text-xs text-slate-600">{soporte.areaUsuaria}</p>
            </div>
          </div>
        </div>

        {/* Pie de página */}
        <div className="text-center text-xs font-inter text-slate-500 border-t border-slate-300 pt-4 print:border-t print:border-slate-400">
          <p>Documento generado automáticamente por SIGEP-REZOLA</p>
          <p>HOSPITAL REZOLA CAÑETE - Unidad de Estadística e Informática</p>
        </div>

        {/* Botones - Solo visibles en pantalla, no en impresión */}
        <div className="flex gap-4 mt-6 print:hidden">
          <button onClick={handlePrint} className="flex-1 bg-sky-600 text-white p-3 rounded-xl font-inter font-bold hover:bg-sky-700 transition-colors">
            Imprimir / Generar PDF
          </button>
          <button onClick={onClose} className="flex-1 bg-slate-200 text-slate-700 p-3 rounded-xl font-inter font-bold hover:bg-slate-300 transition-colors">
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};