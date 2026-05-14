import React from 'react';

export const Header: React.FC = () => {
  return (
    <div className="mb-6 print:mb-4 border-b-2 border-black pb-4">
      <div className="space-y-1 text-center md:text-left">
        <p className="text-[10px] font-black uppercase tracking-[0.3em]">GOBIERNO REGIONAL DE LIMA</p>
        <p className="text-[10px] font-black uppercase tracking-[0.3em]">DIRECCIÓN REGIONAL DE SALUD</p>
        <p className="text-lg md:text-xl font-black uppercase tracking-[0.2em]">HOSPITAL REZOLA CAÑETE</p>
        <p className="text-sm font-bold uppercase tracking-[0.2em]">Unidad de Estadística e Informática</p>
      </div>

      <div className="mt-5 text-center">
        <p className="text-xs md:text-sm uppercase tracking-[0.3em] font-black">FORMATO DE FICHA TÉCNICA INDIVIDUALIZADA DEL BIEN - PARA BAJA</p>
      </div>
    </div>
  );
};
