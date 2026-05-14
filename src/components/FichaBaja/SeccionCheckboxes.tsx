import React from 'react';

interface SeccionCheckboxesProps {
  secciones: any;
  fundamentacion: string;
  onCheckChange: (seccion: string, checked: boolean) => void;
  onFundamentacionChange: (value: string) => void;
}

export const SeccionCheckboxes: React.FC<SeccionCheckboxesProps> = ({
  secciones,
  fundamentacion,
  onCheckChange,
  onFundamentacionChange,
}) => {
  const tipos = [
    { id: 'seccionI_informatico', label: 'a) Informático' },
    { id: 'seccionI_comunicacion', label: 'b) Comunicación' },
    { id: 'seccionI_biomedico', label: 'c) Biomédico' },
    { id: 'seccionI_electricos', label: 'd) Eléctricos, electrónicos y electromecánico' },
    { id: 'seccionI_mobiliario', label: 'e) Mobiliario' },
    { id: 'seccionI_mobiliario_clinico', label: 'f) Mobiliario Clínico' },
  ];

  return (
    <div className="mt-6 space-y-6 text-black bg-white">
      <div className="border border-black p-4">
        <h3 className="font-bold mb-3">I. TIPO DEL BIEN</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {tipos.map((tipo) => (
            <div key={tipo.id} className="flex items-center space-x-2">
              <div 
                onClick={() => onCheckChange(tipo.id, !secciones[tipo.id])}
                className="w-5 h-5 border border-black flex items-center justify-center cursor-pointer font-bold bg-white"
              >
                {secciones[tipo.id] ? 'X' : ''}
              </div>
              <span className="text-sm">{tipo.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="border border-black p-4">
        <h3 className="font-bold mb-2">V. FUNDAMENTACIÓN</h3>
        <textarea
          value={fundamentacion}
          onChange={(e) => onFundamentacionChange(e.target.value)}
          className="w-full border border-slate-300 p-2 text-sm h-24 resize-none bg-white text-black"
          placeholder="Escriba la fundamentación técnica aquí..."
        />
      </div>
    </div>
  );
};