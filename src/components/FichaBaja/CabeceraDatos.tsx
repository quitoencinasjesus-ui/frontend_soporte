import React from 'react';

interface CabeceraDatosProps {
  unidadOrganica: string;
  fechaDocumento: string;
  responsable: string;
  dependencia: string;
  ambiente: string;
  onFieldChange: (field: string, value: string) => void;
  isEditable: boolean;
}

export const CabeceraDatos: React.FC<CabeceraDatosProps> = ({
  unidadOrganica,
  fechaDocumento,
  responsable,
  dependencia,
  ambiente,
  onFieldChange,
  isEditable
}) => {
  return (
    <div className="mb-6">
      <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-4 mb-4">
        <div className="border-2 border-black rounded-lg p-4 bg-white">
          <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-black mb-2">Unidad Orgánica:</p>
          {isEditable ? (
            <input
              type="text"
              value={unidadOrganica}
              onChange={(e) => onFieldChange('unidadOrganica', e.target.value)}
              className="w-full border border-black p-2 rounded text-sm"
            />
          ) : (
            <p className="text-sm font-bold text-black">{unidadOrganica}</p>
          )}
        </div>
        <div className="border-2 border-black rounded-lg p-4 bg-white flex flex-col justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-black mb-2">Fecha</p>
            {isEditable ? (
              <input
                type="date"
                value={fechaDocumento}
                onChange={(e) => onFieldChange('fechaDocumento', e.target.value)}
                className="w-full border border-black p-2 rounded text-sm"
              />
            ) : (
              <p className="text-sm font-bold text-black">{new Date(fechaDocumento).toLocaleDateString('es-ES')}</p>
            )}
          </div>
        </div>
      </div>

      <div className="border-2 border-black rounded-lg bg-white p-3">
        <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-slate-800 mb-3">USUARIO RESPONSABLE DEL BIEN</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-[11px]">
          <label className="border border-black rounded p-2">
            <span className="block font-bold uppercase text-slate-900 mb-1">Responsable</span>
            {isEditable ? (
              <input
                type="text"
                value={responsable}
                onChange={(e) => onFieldChange('responsable', e.target.value)}
                className="w-full border border-slate-300 p-2 rounded text-sm"
              />
            ) : (
              <p className="text-sm font-bold text-slate-900">{responsable}</p>
            )}
          </label>
          <label className="border border-black rounded p-2">
            <span className="block font-bold uppercase text-black mb-1">Dependencia</span>
            {isEditable ? (
              <input
                type="text"
                value={dependencia}
                onChange={(e) => onFieldChange('dependencia', e.target.value)}
                className="w-full border border-black p-2 rounded text-sm"
              />
            ) : (
              <p className="text-sm font-bold text-black">{dependencia}</p>
            )}
          </label>
          <label className="border border-black rounded p-2">
            <span className="block font-bold uppercase text-black mb-1">Ambiente</span>
            {isEditable ? (
              <input
                type="text"
                value={ambiente}
                onChange={(e) => onFieldChange('ambiente', e.target.value)}
                className="w-full border border-black p-2 rounded text-sm"
              />
            ) : (
              <p className="text-sm font-bold text-black">{ambiente}</p>
            )}
          </label>
        </div>
      </div>
    </div>
  );
};
