// Interfaces basadas en las tablas de la base de datos

export interface Usuario {
  id: number;
  nombre: string;
  email: string;
  username?: string;
  password?: string;
  rolId: number;
  ubicacionId: number;
  activo: boolean;
}

export interface Rol {
  id: number;
  nombre: string; // e.g., 'Administrador TI', 'Técnico de Soporte y Redes'
}

export interface Ubicacion {
  id: number;
  nombre: string; // e.g., 'Sistemas', 'Enfermería'
  area: string; // Para determinar color: 'Sistemas' -> Azul IT, otros -> Celeste Médico
  descripcion?: string; // Descripción opcional de la ubicación
}

export interface HistorialMovimiento {
  id: number;
  usuarioId: number;
  hardwareId: number;
  accion: string; // e.g., 'Registro', 'Actualización'
  fecha: string;
  detalles?: string;
}

export interface Software {
  id: number;
  nombre: string;
  version?: string;
  licencia: string;
  plataforma: string;
  estado: string;
  vigencia: string;
  responsable?: string;
  categoria: string;
  equipoAsignado?: string;
}

export interface EstadoEquipo {
  id: number;
  nombre: string;
  categoria: string;
  descripcion: string;
  color: string;
}

// Soporte Técnico
export interface Soporte {
  id: number;
  hardwareId: number;
  nombreEquipo: string;
  codigoPatrimonial: string;
  marca: string;
  modelo: string;
  serie: string;
  areaUsuaria: string;
  responsable: string;
  problemaReportado: string;
  diagnosticoTecnico: string;
  solucionAplicada: string;
  estadoEquipo: string;
  observaciones: string;
  fecha: string;
  usuarioId: number;
}

// Hardware ya existente
export interface Hardware {
  id: number;
  tipo: string;
  marca: string;
  modelo: string;
  serie: string;
  patrimonio: string;
  estado: string;
  ubicacionId?: number;
  especificaciones?: string;
}

// Ficha de Baja - Formato Administrativo Hospitalario
export interface FichaBaja {
  id: number;
  inventario: string;
  descripcion: string;
  marca: string;
  modelo: string;
  serie: string;
  fecha: string;
  seccionI: boolean; // Deterioro del bien
  seccionIII: boolean; // Pérdida parcial
  seccionIV: boolean; // Pérdida total
  seccionVI: boolean; // Obsolescencia
  seccionVII: boolean; // Baja de inventario
  fundamentacion: string;
  usuarioId: number;
  historialSoportes: Soporte[];
}
