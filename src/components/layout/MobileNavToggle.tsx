import { BsList } from "react-icons/bs";
import "./MobileNavToggle.css";

interface MobileNavToggleProps {
  onClick: () => void;
}

const MobileNavToggle: React.FC<MobileNavToggleProps> = ({ onClick }) => {
  return (
    <button
      className="mobile-nav-toggle"
      onClick={onClick}
      aria-label="Abrir menú"
    >
      <BsList />
    </button>
  );
};

export default MobileNavToggle;
