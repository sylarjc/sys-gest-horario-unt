import { useState } from "react";
import { Link } from "react-router-dom";
import { docentes } from "../../data/docentes";
import "./VerDocentes.css";

// Iconos
import { BsAward, BsClockHistory } from "react-icons/bs";

const VerDocentes = () => {
  const [filtroTipo, setFiltroTipo] = useState<string>("");

  const handleFiltroChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFiltroTipo(e.target.value);
  };

  const docentesFiltrados = filtroTipo
    ? docentes.filter((docente) => docente.tipo === filtroTipo)
    : docentes;

  return (
    <div className="docentes-page-container">
      {/* --- Encabezado de la Página --- */}
      <header className="page-header">
        <h2>Directorio de Docentes</h2>
        <div className="filter-container">
          <label htmlFor="filtroTipo" className="filter-label">
            Filtrar por tipo:
          </label>
          <select
            id="filtroTipo"
            className="filter-select"
            value={filtroTipo}
            onChange={handleFiltroChange}
          >
            <option value="">Todos</option>
            <option value="Principal">Principal</option>
            <option value="Asociado">Asociado</option>
            <option value="Auxiliar">Auxiliar</option>
          </select>
        </div>
      </header>

      {/* --- Grilla de Docentes --- */}
      <div className="docentes-grid">
        {docentesFiltrados.map((docente) => (
          <div className="docente-card" key={docente.id}>
            <img
              src={docente.imagen}
              alt={`Foto de ${docente.nombre}`}
              className="card-img-top"
            />
            <div className="card-body">
              <h5 className="docente-name">{docente.nombre}</h5>
              <div className="docente-details">
                <span>
                  <BsAward /> {docente.tipo}
                </span>
                <br />
                <span>
                  <BsClockHistory /> {docente.tipo_trabajo}
                </span>
              </div>
              <Link to={docente.link} className="btn-view-profile">
                Ver Perfil
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VerDocentes;