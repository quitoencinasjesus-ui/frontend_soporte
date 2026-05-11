import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Importamos el Layout (el que tiene tu Sidebar y Navbar)
import { Layout } from '../components/layout/Layout';

// Importamos las páginas de tus carpetas Dashboard e Inventory
import { DashboardPage } from '../pages/Dashboard/DashboardPage';
import { InventoryListPage } from '../pages/Inventory/InventoryListPage';
import { InventoryFormPage } from '../pages/Inventory/InventoryFormPage';
import { SoftwareListPage } from '../pages/Software/SoftwareListPage';
import { UsuariosPage } from '../pages/Usuarios/UsuariosPage';
import { RolesPage } from '../pages/Roles/RolesPage';
import { MovimientosPage } from '../pages/Movimientos/MovimientosPage';
import { EstadosPage } from '../pages/Estados/EstadosPage';
import { UbicacionesPage } from '../pages/Ubicaciones/UbicacionesPage';
import { ReportesPage } from '../pages/Reportes/ReportesPage';
import { ConfiguracionPage } from '../pages/Configuracion/ConfiguracionPage';
import { MonitoreoPage } from '../pages/Monitoreo/MonitoreoPage';
import { SoportePage } from '../pages/Soporte/SoportePage';
import { IncidenciasPage } from '../pages/Incidencias/IncidenciasPage';
import { DispositivosPage } from '../pages/Dispositivos/DispositivosPage';
import { EquiposPage } from '../pages/Equipos/EquiposPage';

export const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* El Layout es la ruta principal que envuelve a las demás */}
        <Route path="/" element={<Layout />}>
          
          {/* Al entrar a la web, lo primero que se ve es el Dashboard */}
          <Route index element={<DashboardPage />} />
          
          {/* Rutas del sistema TI hospitalario */}
          <Route path="inventario/hardware" element={<InventoryListPage />} />
          <Route path="inventario/software" element={<SoftwareListPage />} />
          <Route path="inventario" element={<Navigate to="/inventario/hardware" replace />} />
          <Route path="usuarios" element={<UsuariosPage />} />
          <Route path="roles" element={<RolesPage />} />
          <Route path="movimientos" element={<MovimientosPage />} />
          <Route path="estados" element={<EstadosPage />} />
          <Route path="ubicaciones" element={<UbicacionesPage />} />
          <Route path="reportes" element={<ReportesPage />} />
          <Route path="configuracion" element={<ConfiguracionPage />} />
          <Route path="monitoreo" element={<MonitoreoPage />} />
          <Route path="soporte" element={<SoportePage />} />
          <Route path="incidencias" element={<IncidenciasPage />} />
          <Route path="dispositivos" element={<DispositivosPage />} />
          <Route path="equipos" element={<EquiposPage />} />
          <Route path="inventario/nuevo" element={<InventoryFormPage />} />
          
          {/* Si el usuario escribe una ruta que no existe, lo mandamos al inicio */}
          <Route path="*" element={<Navigate to="/" replace />} />
          
        </Route>
      </Routes>
    </BrowserRouter>
  );
};