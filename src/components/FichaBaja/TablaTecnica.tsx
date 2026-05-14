import React from 'react';

interface TablaTecnicaProps {
  data: {
    inventario: string;
    descripcion: string;
    marca: string;
    modelo: string;
    serie: string;
    dimension: string;
    color: string;
    fechaAdquisicion: string;
  };
  onDataChange: (field: string, value: string) => void;
  isEditable: boolean;
}

export const TablaTecnica: React.FC<TablaTecnicaProps> = ({ data, onDataChange, isEditable }) => {
  return (
    <div className="mb-6">
      <h3 className="text-sm font-black uppercase tracking-[0.2em] mb-3 text-black">II. DETALLE TÉCNICO</h3>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse border border-black text-[11px]">
          <thead>
            <tr className="bg-slate-100">
              <th className="border border-black px-2 py-2 text-left">INVENTARIO 2024</th>
              <th className="border border-black px-2 py-2 text-left">DESCRIPCIÓN</th>
              <th className="border border-black px-2 py-2 text-left">MARCA</th>
              <th className="border border-black px-2 py-2 text-left">MODELO</th>
              <th className="border border-black px-2 py-2 text-left">SERIE</th>
              <th className="border border-black px-2 py-2 text-left">DIMENSIÓN</th>
              <th className="border border-black px-2 py-2 text-left">COLOR</th>
              <th className="border border-black px-2 py-2 text-left">FECHA DE ADQUISICIÓN</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-black p-2">
                {isEditable ? (
                  <input
                    type="text"
                    value={data.inventario}
                    onChange={(e) => onDataChange('inventario', e.target.value)}
                    className="w-full border border-slate-300 p-2 rounded text-xs"
                  />
                ) : (
                  <span className="font-semibold">{data.inventario}</span>
                )}
              </td>
              <td className="border border-black p-2">
                {isEditable ? (
                  <input
                    type="text"
                    value={data.descripcion}
                    onChange={(e) => onDataChange('descripcion', e.target.value)}
                    className="w-full border border-slate-300 p-2 rounded text-xs"
                  />
                ) : (
                  <span className="font-semibold">{data.descripcion}</span>
                )}
              </td>
              <td className="border border-black p-2">
                {isEditable ? (
                  <input
                    type="text"
                    value={data.marca}
                    onChange={(e) => onDataChange('marca', e.target.value)}
                    className="w-full border border-slate-300 p-2 rounded text-xs"
                  />
                ) : (
                  <span className="font-semibold">{data.marca}</span>
                )}
              </td>
              <td className="border border-black p-2">
                {isEditable ? (
                  <input
                    type="text"
                    value={data.modelo}
                    onChange={(e) => onDataChange('modelo', e.target.value)}
                    className="w-full border border-slate-300 p-2 rounded text-xs"
                  />
                ) : (
                  <span className="font-semibold">{data.modelo}</span>
                )}
              </td>
              <td className="border border-black p-2">
                {isEditable ? (
                  <input
                    type="text"
                    value={data.serie}
                    onChange={(e) => onDataChange('serie', e.target.value)}
                    className="w-full border border-slate-300 p-2 rounded text-xs"
                  />
                ) : (
                  <span className="font-semibold">{data.serie}</span>
                )}
              </td>
              <td className="border border-black p-2">
                {isEditable ? (
                  <input
                    type="text"
                    value={data.dimension}
                    onChange={(e) => onDataChange('dimension', e.target.value)}
                    className="w-full border border-slate-300 p-2 rounded text-xs"
                  />
                ) : (
                  <span className="font-semibold">{data.dimension}</span>
                )}
              </td>
              <td className="border border-black p-2">
                {isEditable ? (
                  <input
                    type="text"
                    value={data.color}
                    onChange={(e) => onDataChange('color', e.target.value)}
                    className="w-full border border-slate-300 p-2 rounded text-xs"
                  />
                ) : (
                  <span className="font-semibold">{data.color}</span>
                )}
              </td>
              <td className="border border-black p-2">
                {isEditable ? (
                  <input
                    type="date"
                    value={data.fechaAdquisicion}
                    onChange={(e) => onDataChange('fechaAdquisicion', e.target.value)}
                    className="w-full border border-slate-300 p-2 rounded text-xs"
                  />
                ) : (
                  <span className="font-semibold">{new Date(data.fechaAdquisicion).toLocaleDateString('es-ES')}</span>
                )}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};
