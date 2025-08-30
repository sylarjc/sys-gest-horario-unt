import { NavLink, useNavigate } from "react-router-dom";
import "./Sidebar.css";
import {
  BsHouseDoorFill,
  BsPersonFill,
  BsPeopleFill,
  BsCalendarPlusFill,
  BsInfoCircleFill,
  BsBoxArrowLeft,
  BsArrowLeftRight,
} from "react-icons/bs";

const navLinks = [
  { to: "/Inicio", label: "Inicio", icon: <BsHouseDoorFill /> },
  { to: "/Perfil", label: "Perfil de usuario", icon: <BsPersonFill /> },
  { to: "/VerDocentes", label: "Ver docentes", icon: <BsPeopleFill /> },
  {
    to: "/RegistrarHorarios",
    label: "Registrar horarios",
    icon: <BsCalendarPlusFill />,
  },
  { to: "/AcercaDe", label: "Acerca de", icon: <BsInfoCircleFill /> },
];

interface SidebarProps {
  isCollapsed: boolean;
  toggleSidebar: () => void;
  isMobileOpen: boolean; // Prop para estado móvil
}

const Sidebar: React.FC<SidebarProps> = ({
  isCollapsed,
  toggleSidebar,
  isMobileOpen,
}) => {
  const navigate = useNavigate();

  const handleLogout = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <aside
      className={`sidebar ${isCollapsed ? "collapsed" : ""} ${
        isMobileOpen ? "mobile-open" : ""
      }`}
    >
      <div className="sidebar-header">
        <img
          src="/Universidad_Nacional_de_Trujillo_-_Per%C3%BA_vector_logo.png"
          alt="Logo UNT"
          className="sidebar-logo"
        />
        <div className="sidebar-title-container">
          <h2 className="fs-3 fw-bold">Gestión</h2>
          <h3 className="fs-5 fw-normal">UNT Horarios</h3>
        </div>
      </div>

      <nav className="sidebar-nav">
        {navLinks.map((link) => (
          <NavLink key={link.to} to={link.to} className="nav-link">
            <span className="nav-icon">{link.icon}</span>
            <span className="nav-label">{link.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <a href="/" onClick={handleLogout} className="nav-link logout-link">
          <span className="nav-icon">
            <BsBoxArrowLeft />
          </span>
          <span className="nav-label">Cerrar sesión</span>
        </a>
        <button onClick={toggleSidebar} className="nav-link collapse-btn">
          <span className="nav-icon">
            <BsArrowLeftRight />
          </span>
          <span className="nav-label">Contraer</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
