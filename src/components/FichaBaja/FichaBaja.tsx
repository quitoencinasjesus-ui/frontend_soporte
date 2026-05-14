import React from 'react';
import { Header } from './Header';
import { CabeceraDatos } from './CabeceraDatos';
import { TablaTecnica } from './TablaTecnica';
import { SeccionCheckboxes } from './SeccionCheckboxes';
import { FooterFirmas } from './FooterFirmas';

export const FichaBaja = () => {
  return (
    <div className="max-w-4xl mx-auto p-8 bg-white shadow-lg my-10 border border-slate-300 text-black">
      <Header />
      
      <CabeceraDatos 
        unidadOrganica="" 
        fechaDocumento="" 
        responsable="" 
        dependencia="" 
        ambiente="" 
        onFieldChange={() => {}} 
        isEditable={true} 
      />

      <SeccionCheckboxes 
        secciones={{}} 
        fundamentacion="" 
        onCheckChange={() => {}} 
        onFundamentacionChange={() => {}} 
      />

      <TablaTecnica 
        data={{
          inventario: '',
          descripcion: '',
          marca: '',
          modelo: '',
          serie: '',
          dimension: '',
          color: '',
          fechaAdquisicion: ''
        }} 
        onDataChange={() => {}} 
        isEditable={true} 
      />

      <FooterFirmas fecha={new Date().toISOString()} />
    </div>
  );
};