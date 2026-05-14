// src/services/api.ts

import { Usuario, Rol, Ubicacion, HistorialMovimiento, Hardware, Software, EstadoEquipo, Soporte } from '../types';

// Estos son los datos de tu Excel de HARDWARE (Hospital Rezola)
const HARDWARE_DATABASE: Hardware[] = [
  { 
    id: 1, 
    tipo: 'FIREWALL', 
    modelo: 'FPR-1140', 
    marca: 'CISCO', 
    serie: 'JMX2334X0W0', 
    patrimonio: '3834', 
    estado: 'NORMAL',
    ubicacionId: 1
  },
  { 
    id: 2, 
    tipo: 'CONTROLADOR INAL.', 
    modelo: '3504', 
    marca: 'CISCO', 
    serie: 'FCW2331M070', 
    patrimonio: '3781', 
    estado: 'NORMAL',
    ubicacionId: 1
  },
  { 
    id: 3, 
    tipo: 'GRABADOR CCTV (NVR)', 
    modelo: 'XRN-3010A', 
    marca: 'WISENET', 
    serie: 'ZM2Z6V4M600017V', 
    patrimonio: '3780', 
    estado: 'NORMAL',
    ubicacionId: 1
  },
  { 
    id: 4, 
    tipo: 'GRABADOR NVR', 
    modelo: 'DS-7616NI-Q2', 
    marca: 'HIKVISION', 
    serie: 'D83810276', 
    patrimonio: '3779', 
    estado: 'NORMAL',
    ubicacionId: 1
  }
];

// Mock data para las nuevas tablas
const USUARIOS_DATABASE: Usuario[] = [
  { id: 1, nombre: 'Coordinador TI', email: 'coord-ti@rezola.gob.pe', username: 'coordti', password: 'Admin123!', rolId: 1, ubicacionId: 1, activo: true },
  { id: 2, nombre: 'Técnico de Redes', email: 'redes@rezola.gob.pe', username: 'tecnico', password: 'Soporte123!', rolId: 2, ubicacionId: 4, activo: true }
];

const ROLES_DATABASE: Rol[] = [
  { id: 1, nombre: 'Administrador TI' },
  { id: 2, nombre: 'Técnico de Soporte y Redes' }
];

const UBICACIONES_DATABASE: Ubicacion[] = [
  { id: 1, nombre: 'Centro de Cómputo', area: 'Sistemas', descripcion: 'Centro de datos principal del hospital con servidores críticos' },
  { id: 2, nombre: 'Enfermería Central', area: 'Médica', descripcion: 'Área de enfermería con equipos médicos y administrativos' },
  { id: 3, nombre: 'Admisión', area: 'Administrativa', descripcion: 'Zona de admisión y recepción de pacientes' },
  { id: 4, nombre: 'Sala de Servidores', area: 'Sistemas', descripcion: 'Sala de servidores y equipos de red principales' }
];

const SOFTWARE_DATABASE: Software[] = [
  { id: 1, nombre: 'MS Office 365', version: '2021', licencia: 'Por Usuario', plataforma: 'Windows', estado: 'Activo', vigencia: '2025-12-31', responsable: 'Coordinador TI', categoria: 'Oficina', equipoAsignado: 'PCs Administrativos' },
  { id: 2, nombre: 'SIAF', version: '2.5', licencia: 'Central', plataforma: 'Web', estado: 'Activo', vigencia: '2026-06-30', responsable: 'Sistemas Hospitalarios', categoria: 'Médico', equipoAsignado: 'Servidor Central' },
  { id: 3, nombre: 'Firma Digital', version: '1.0', licencia: 'Empresa', plataforma: 'Web', estado: 'Vencido', vigencia: '2024-11-12', responsable: 'Sistemas Hospitalarios', categoria: 'Seguridad', equipoAsignado: 'Estación de Firma' }
];

const ESTADOS_DATABASE: EstadoEquipo[] = [
  { id: 1, nombre: 'Normal', categoria: 'Operativo', descripcion: 'Equipo operativo sin incidencias', color: 'bg-emerald-100 text-emerald-700' },
  { id: 2, nombre: 'Mantenimiento', categoria: 'Servicio', descripcion: 'En mantenimiento preventivo o correctivo', color: 'bg-amber-100 text-amber-700' },
  { id: 3, nombre: 'Obsoleto', categoria: 'Retiro', descripcion: 'Equipo con fin de vida útil', color: 'bg-slate-100 text-slate-700' }
];

const HISTORIAL_DATABASE: HistorialMovimiento[] = [
  { id: 1, usuarioId: 1, hardwareId: 1, accion: 'Registro', fecha: '2026-05-10 09:20', detalles: 'Firewall Cisco agregado al hospital' },
  { id: 2, usuarioId: 2, hardwareId: 3, accion: 'Actualización', fecha: '2026-05-09 15:40', detalles: 'Cámara CCTV de ingreso revisada' },
  { id: 3, usuarioId: 1, hardwareId: 2, accion: 'Traslado', fecha: '2026-05-08 11:05', detalles: 'Controlador movido a sala de servidores hospitalarios' }
];

const SOPORTE_DATABASE: Soporte[] = [
  {
    id: 1,
    hardwareId: 1,
    nombreEquipo: 'Firewall Perimetral',
    codigoPatrimonial: '3834',
    marca: 'CISCO',
    modelo: 'FPR-1140',
    serie: 'JMX2334X0W0',
    areaUsuaria: 'Sistemas',
    responsable: 'Coordinador TI',
    problemaReportado: 'Falla en conectividad de red del hospital',
    diagnosticoTecnico: 'Interferencia en configuración VLAN de servicios críticos',
    solucionAplicada: 'Ajuste de rutas y restablecimiento de sesiones',
    estadoEquipo: 'Normal',
    observaciones: 'Monitoreo estable tras intervención',
    fecha: '2026-05-12',
    usuarioId: 1
  }
];

// Este objeto es el que exporta las funciones para usar en tus páginas
export const inventoryService = {
  // Función para obtener la lista
  getHardware: () => {
    return HARDWARE_DATABASE;
  },
  getSoftware: () => {
    return SOFTWARE_DATABASE;
  },
  getEstados: () => {
    return ESTADOS_DATABASE;
  },
  getUsuarios: () => {
    return USUARIOS_DATABASE;
  },
  getRoles: () => {
    return ROLES_DATABASE;
  },
  getUbicaciones: () => {
    return UBICACIONES_DATABASE;
  },
  getHistorial: () => {
    return HISTORIAL_DATABASE;
  },
  
  // Soporte Técnico
  getSoporte: () => {
    return SOPORTE_DATABASE;
  },
  getSoporteByHardware: (hardwareId: number) => {
    return SOPORTE_DATABASE.filter(s => s.hardwareId === hardwareId);
  },
  addSoporte: (soporte: Omit<Soporte, 'id'>, usuarioId: number) => {
    const newId = SOPORTE_DATABASE.length + 1;
    const newSoporte = { ...soporte, id: newId };
    SOPORTE_DATABASE.push(newSoporte);
    
    // Actualizar estado del hardware si cambió
    const hardware = HARDWARE_DATABASE.find(h => h.id === soporte.hardwareId);
    if (hardware && hardware.estado !== soporte.estadoEquipo) {
      hardware.estado = soporte.estadoEquipo;
    }
    
    // Registrar en historial
    HISTORIAL_DATABASE.push({
      id: HISTORIAL_DATABASE.length + 1,
      usuarioId,
      hardwareId: soporte.hardwareId,
      accion: 'Soporte',
      fecha: new Date().toISOString(),
      detalles: `Soporte registrado para ${soporte.nombreEquipo}`
    });
    
    console.log("Soporte registrado:", newSoporte);
    return { success: true, soporte: newSoporte };
  },
  
  // Función para cuando quieras agregar uno nuevo desde el formulario
  addHardware: (item: Hardware, usuarioId: number) => {
    const newId = HARDWARE_DATABASE.length + 1;
    const newHardware = { ...item, id: newId };
    HARDWARE_DATABASE.push(newHardware);
    
    // Registrar en historial
    HISTORIAL_DATABASE.push({
      id: HISTORIAL_DATABASE.length + 1,
      usuarioId,
      hardwareId: newId,
      accion: 'Registro',
      fecha: new Date().toISOString(),
      detalles: `Equipo ${item.tipo} registrado`
    });
    
    console.log("Guardando en SIGEP-REZOLA...", newHardware);
    return { success: true };
  },

  // Funciones para usuarios y roles
  login: (identifier: string, password: string) => {
    // Lógica simple para pruebas frontend
    if (!identifier) return null;
    
    const isAdmin = identifier.toLowerCase().includes('admin');
    const roleId = isAdmin ? 1 : 2; // 1: Administrador TI, 2: Técnico de Soporte
    const ubicacionId = isAdmin ? 1 : 4; // Data Center o Central de Cómputo
    
    // Crear usuario dinámicamente basado en el email
    const tempUser: Usuario = {
      id: isAdmin ? 1 : 2,
      nombre: isAdmin ? 'Administrador' : 'Técnico de Soporte',
      email: identifier,
      username: identifier.split('@')[0],
      password: 'temp',
      rolId: roleId,
      ubicacionId: ubicacionId,
      activo: true
    };
    
    const rol = ROLES_DATABASE.find(r => r.id === roleId);
    const ubicacion = UBICACIONES_DATABASE.find(u => u.id === ubicacionId);
    
    return { user: tempUser, rol, ubicacion };
  },

  loginAsRole: (roleId: number) => {
    const user = USUARIOS_DATABASE.find(u => u.rolId === roleId);
    if (!user) return null;
    const rol = ROLES_DATABASE.find(r => r.id === user.rolId);
    const ubicacion = UBICACIONES_DATABASE.find(u => u.id === user.ubicacionId);
    return { user, rol, ubicacion };
  }
};