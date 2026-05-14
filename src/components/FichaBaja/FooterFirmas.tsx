import React from 'react';

interface FooterFirmasProps {
  fecha: string;
}

export const FooterFirmas: React.FC<FooterFirmasProps> = ({ fecha }) => {
  return (
    <div className="mt-8 print:mt-6">
      <div className="border-t-2 border-black pt-6">
        <h3 className="text-sm font-black uppercase tracking-[0.2em] mb-4">Firmas</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            'ESPECIALISTA',
            'VALIDADOR',
            'JEFE DE DEPENDENCIA DE AREA USUARIA',
            'JEFE DEL AREA DE CONTROL PATRIMONIAL'
          ].map((label) => (
            <div key={label} className="border border-black rounded-lg p-3 min-h-[110px]">
              <div className="h-14 border-b border-black mb-3"></div>
              <p className="text-[10px] font-black uppercase tracking-[0.2em]">{label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 text-right text-[10px] uppercase tracking-[0.2em]">
        <p>Fecha de emisión: {new Date(fecha).toLocaleDateString('es-ES')}</p>
      </div>
    </div>
  );
};
