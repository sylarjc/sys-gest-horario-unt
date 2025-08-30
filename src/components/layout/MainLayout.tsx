import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar/Sidebar";
import MobileNavToggle from "./MobileNavToggle";
import "./MainLayout.css";

const MainLayout = () => {
  // Estado para el colapso en ESCRITORIO
  const [isSidebarCollapsed, setSidebarCollapsed] = useState(false);
  // Estado para abrir/cerrar en MÓVIL
  const [isMobileNavOpen, setMobileNavOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarCollapsed(!isSidebarCollapsed);
  };

  // Función para el menú móvil
  const toggleMobileNav = () => {
    setMobileNavOpen(!isMobileNavOpen);
  };

  return (
    <div className="layout-container">
      {/* El botón de hamburguesa, se renderiza siempre pero solo es visible en móvil */}
      <MobileNavToggle onClick={toggleMobileNav} />

      {/* Overlay para oscurecer el fondo cuando el menú móvil está abierto */}
      {isMobileNavOpen && (
        <div className="layout-overlay" onClick={toggleMobileNav}></div>
      )}

      <Sidebar
        isCollapsed={isSidebarCollapsed}
        toggleSidebar={toggleSidebar}
        isMobileOpen={isMobileNavOpen} // Pasamos el nuevo estado al sidebar
      />
      <main className={`main-content ${isSidebarCollapsed ? "collapsed" : ""}`}>
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;
