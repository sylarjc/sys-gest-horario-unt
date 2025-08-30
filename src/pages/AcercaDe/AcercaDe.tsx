import { miembros } from "../../data/team";
import "./AcercaDe.css";

const AcercaDe = () => {
  return (
    <div className="acerca-de-page">
      <h1 className="page-title">Acerca del desarrollo</h1>
      <p className="page-intro">
        Este proyecto se realizó como parte del curso Ingeniería de Software II,
        es el prototipo de una página de gestión de horarios de la Escuela de
        Informática de la UNT. Todo lo que se puede observar es front-end, fue
        hecho en React. Esta es una versión mejorada de lo que se presentó en
        aquel entonces.
      </p>

      <div className="team-grid">
        {miembros.map((miembro, index) => (
          <div className="team-card" key={index}>
            <img
              src={miembro.imagen}
              alt={`Foto de ${miembro.nombre}`}
              className="team-photo"
            />
            <h3 className="team-name">{miembro.nombre}</h3>
            <p className="team-role">{miembro.rol}</p>
            {/* Si la descripción existe, se muestra. Si no, no ocupa espacio. */}
            {miembro.descripcion && (
              <p className="team-description">{miembro.descripcion}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AcercaDe;
