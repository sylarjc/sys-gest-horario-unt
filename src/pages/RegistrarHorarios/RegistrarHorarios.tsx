import { useState } from "react";
import { Dropdown } from "react-bootstrap";
import { Link } from "react-router-dom";
import { cyclesData } from "../../data/cycles";
import "./RegistrarHorarios.css";

// Iconos para los detalles
import { BsCalendar, BsJournal, BsMortarboard } from "react-icons/bs";

const RegistrarHorarios = () => {
  const [selectedYear, setSelectedYear] = useState<string>("");
  const [selectedPeriod, setSelectedPeriod] = useState<string>("");
  const [selectedYearAcademic, setSelectedYearAcademic] = useState<string>("");

  const filteredCycles = cyclesData.filter((cycle) => {
    const matchesYear = selectedYear ? cycle.year === selectedYear : true;
    const matchesPeriod = selectedPeriod
      ? cycle.period === selectedPeriod
      : true;
    const matchesAcademicYear = selectedYearAcademic
      ? cycle.academicYear === parseInt(selectedYearAcademic)
      : true;
    return matchesYear && matchesPeriod && matchesAcademicYear;
  });

  return (
    <div className="registrar-horarios-page">
      <header className="page-header">
        <h2>Selección de Ciclo Académico</h2>
        <div className="filters-bar">
          <Dropdown
            className="filter-dropdown"
            onSelect={(e) => setSelectedYear(e as string)}
          >
            <Dropdown.Toggle id="dropdown-year">
              Año: {selectedYear || "Todos"}
            </Dropdown.Toggle>
            <Dropdown.Menu>
              <Dropdown.Item eventKey="">Todos</Dropdown.Item>
              <Dropdown.Item eventKey="2024">2024</Dropdown.Item>
              <Dropdown.Item eventKey="2025">2025</Dropdown.Item>
              <Dropdown.Item eventKey="2026">2026</Dropdown.Item>
              <Dropdown.Item eventKey="2027">2027</Dropdown.Item>
              <Dropdown.Item eventKey="2028">2028</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>

          <Dropdown
            className="filter-dropdown"
            onSelect={(e) => setSelectedPeriod(e as string)}
          >
            <Dropdown.Toggle id="dropdown-period">
              Periodo: {selectedPeriod || "Todos"}
            </Dropdown.Toggle>
            <Dropdown.Menu>
              <Dropdown.Item eventKey="">Todos</Dropdown.Item>
              <Dropdown.Item eventKey="I">I</Dropdown.Item>
              <Dropdown.Item eventKey="II">II</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>

          <Dropdown
            className="filter-dropdown"
            onSelect={(e) => setSelectedYearAcademic(e as string)}
          >
            <Dropdown.Toggle id="dropdown-academic-year">
              Año Académico:{" "}
              {selectedYearAcademic ? `${selectedYearAcademic}º` : "Todos"}
            </Dropdown.Toggle>
            <Dropdown.Menu>
              <Dropdown.Item eventKey="">Todos</Dropdown.Item>
              <Dropdown.Item eventKey="1">1º Año</Dropdown.Item>
              <Dropdown.Item eventKey="2">2º Año</Dropdown.Item>
              <Dropdown.Item eventKey="3">3º Año</Dropdown.Item>
              <Dropdown.Item eventKey="4">4º Año</Dropdown.Item>
              <Dropdown.Item eventKey="5">5º Año</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        </div>
      </header>

      <div className="cycles-grid">
        {filteredCycles.length > 0 ? (
          filteredCycles.map((cycle) => (
            <div
              className="cycle-card"
              key={`${cycle.year}-${cycle.period}-${cycle.roman}`}
            >
              <div
                className="cycle-card-image"
                style={{ backgroundImage: `url('/inf.jpg')` }}
              >
                <h3>{cycle.roman}</h3>
              </div>
              <div className="cycle-card-info">
                <div className="cycle-card-details">
                  <p className="mb-1">
                    <BsCalendar /> Año: {cycle.year}
                  </p>
                  <p className="mb-1">
                    <BsJournal /> Periodo: {cycle.period}
                  </p>
                  <p>
                    <BsMortarboard /> Año Académico: {cycle.academicYear}º
                  </p>
                </div>
                <Link to={`/curso/${cycle.roman}`} className="btn-view-courses">
                  Ver Cursos
                </Link>
              </div>
            </div>
          ))
        ) : (
          <p>No se encontraron ciclos con los filtros seleccionados.</p>
        )}
      </div>
    </div>
  );
};

export default RegistrarHorarios;
