import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

export const Sidebar = () => {
  const location = useLocation();
  const { user, rol } = useAuth();
  const [expandedItems, setExpandedItems] = useState<string[]>([]);

  const toggleExpanded = (label: string) => {
    setExpandedItems(prev => 
      prev.includes(label) 
        ? prev.filter(item => item !== label)
        : [...prev, label]
    );
  };

  const menuItems = [
    { path: '/', label: 'Dashboard', icon: '📊', roles: ['Administrador TI', 'Técnico de Soporte y Redes'] },
    // Administrador TI
    { path: '/usuarios', label: 'Usuarios', icon: '👥', roles: ['Administrador TI'] },
    { path: '/roles', label: 'Roles', icon: '🛡️', roles: ['Administrador TI'] },
    { path: '/reportes', label: 'Reportes', icon: '📈', roles: ['Administrador TI'] },
    { path: '/configuracion', label: 'Configuración', icon: '⚙️', roles: ['Administrador TI'] },
    { 
      label: 'Inventario', 
      icon: '🖥️', 
      roles: ['Administrador TI', 'Técnico de Soporte y Redes'],
      subItems: [
        { path: '/inventario/hardware', label: 'Hardware', icon: '💻' },
        { path: '/inventario/software', label: 'Software', icon: '📱' }
      ]
    },
    { path: '/monitoreo', label: 'Monitoreo de Red', icon: '🌐', roles: ['Administrador TI'] },
    // Técnico de Soporte y Redes
    { path: '/soporte', label: 'Soporte Técnico', icon: '🔧', roles: ['Técnico de Soporte y Redes'] },
    { path: '/incidencias', label: 'Incidencias', icon: '🚨', roles: ['Técnico de Soporte y Redes'] },
    { path: '/dispositivos', label: 'Dispositivos de Red', icon: '🔌', roles: ['Técnico de Soporte y Redes'] },
    { path: '/equipos', label: 'Equipos Asignados', icon: '💼', roles: ['Técnico de Soporte y Redes'] }
  ];

  const filteredMenuItems = menuItems.filter(item => rol && item.roles.includes(rol.nombre));

  return (
    <aside className="w-72 bg-slate-950 min-h-screen p-6 flex flex-col border-r border-slate-800">
      <div className="mb-8 px-2">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-sky-500 rounded-xl flex items-center justify-center text-white font-black">IT</div>
          <div>
            <h2 className="text-2xl font-manrope font-black text-white tracking-tighter uppercase">SIGEP-REZOLA</h2>
            <p className="text-sm font-inter text-slate-400 uppercase tracking-[0.2em]">REZOLA</p>
          </div>
        </div>
      </div>

      <div className="mb-8 rounded-2xl border border-slate-700/60 bg-slate-900/50 p-4 shadow-lg shadow-slate-950/30 hover:bg-slate-900/70 transition-all duration-200">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-sky-500 to-sky-600 flex items-center justify-center text-sm font-black text-white shadow-md border border-sky-400/30">
            {user?.nombre.split(' ').map((n) => n[0]).join('')}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-manrope font-bold text-white leading-tight truncate">{user?.nombre}</p>
            <p className="text-[10px] font-inter uppercase tracking-[0.1em] text-slate-400 mt-1">{rol?.nombre}</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-2">
        {filteredMenuItems.map((item) => {
          const isExpanded = expandedItems.includes(item.label);
          const hasSubItems = item.subItems && item.subItems.length > 0;
          const isActive = hasSubItems 
            ? item.subItems.some(sub => location.pathname === sub.path)
            : location.pathname === item.path;

          return (
            <div key={item.label}>
              {hasSubItems ? (
                <button
                  onClick={() => toggleExpanded(item.label)}
                  className={`flex items-center justify-between w-full gap-4 p-4 rounded-xl transition-all duration-300 font-inter font-semibold text-sm group ${
                    isActive 
                      ? 'bg-sky-600 text-white shadow-xl shadow-sky-900/40 translate-x-2' 
                      : 'text-slate-500 hover:bg-slate-900/60 hover:text-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className="text-xl">{item.icon}</span>
                    <span>{item.label}</span>
                  </div>
                  <svg 
                    className={`w-5 h-5 transition-transform duration-300 flex-shrink-0 ${isExpanded ? 'rotate-180' : ''}`}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              ) : (
                <Link 
                  to={item.path!} 
                  className={`flex items-center gap-4 p-4 rounded-xl transition-all duration-300 font-inter font-semibold text-sm ${
                    isActive 
                      ? 'bg-sky-600 text-white shadow-xl shadow-sky-900/40 translate-x-2' 
                      : 'text-slate-500 hover:bg-slate-900/60 hover:text-slate-200'
                  }`}
                >
                  <span className="text-xl">{item.icon}</span>
                  {item.label}
                </Link>
              )}

              {hasSubItems && (
                <div 
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isExpanded ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="ml-4 mt-2 space-y-1 border-l-2 border-sky-600/30 pl-4">
                    {item.subItems.map((subItem) => (
                      <Link 
                        key={subItem.path}
                        to={subItem.path} 
                        className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-200 font-inter font-medium text-sm ${
                          location.pathname === subItem.path 
                            ? 'bg-sky-500/25 text-sky-100 border-l-2 border-sky-400 pl-3 shadow-md shadow-sky-500/20' 
                            : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
                        }`}
                      >
                        <span className="text-lg flex-shrink-0">{subItem.icon}</span>
                        <span className="flex-grow">{subItem.label}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </nav>

      <div className="mt-auto p-5 bg-sky-600/10 rounded-2xl border border-sky-500/20">
        <p className="text-[10px] font-inter text-sky-400 uppercase font-black tracking-widest text-center">Sistema v1.0</p>
      </div>
    </aside>
  );
};