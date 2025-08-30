import { useParams } from "react-router-dom";
import { useState } from "react";
import { Tab, Tabs, Button } from "react-bootstrap";
import { docentes } from "../../data/docentes";
import "./DetallesDocente.css";

// Para importar los iconos
import { BsPersonBadge, BsAward, BsClockHistory, BsBuilding } from "react-icons/bs";

const DetallesDocente = () => {
    const { id } = useParams<{ id: string }>();
    const docente = docentes.find((d) => d.id.toString() === id);
    const [turnosSeleccionados, setTurnosSeleccionados] = useState<string[]>([]);
  
    if (!docente) {
      return <div className="docente-detalle-page"><p>Docente no encontrado.</p></div>;
    }
  
    const handleCheckboxChange = (turno: string) => {
      setTurnosSeleccionados((prevState) =>
        prevState.includes(turno)
          ? prevState.filter((t) => t !== turno)
          : [...prevState, turno]
      );
    };

    const dias = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"];
  
    return (
        <div className="docente-detalle-page">
          <header className="profile-header-details">
            {/* --- Columna de la Imagen --- */}
            <div className="profile-image-card">
              <img src={docente.imagen} alt={`Foto de ${docente.nombre}`} />
            </div>
  
            {/* --- Columna de la Información --- */}
            <div className="profile-info-card">
              <h3>{docente.nombre}</h3>
              <ul className="info-list-details">
                {docente.cargo && (
                  <li><span className="info-icon"><BsPersonBadge /></span><strong>Cargo:</strong>&nbsp;{docente.cargo}</li>
                )}
                <li><span className="info-icon"><BsAward /></span><strong>Tipo:</strong>&nbsp;{docente.tipo}</li>
                <li><span className="info-icon"><BsClockHistory /></span><strong>Trabajo:</strong>&nbsp;{docente.tipo_trabajo}</li>
                <li><span className="info-icon"><BsBuilding /></span><strong>Departamento:</strong>&nbsp;Informática</li>
              </ul>
            </div>
          </header>
  
          <Tabs defaultActiveKey="turnos" id="docente-tabs" variant="pills" fill className="mb-3">
            <Tab eventKey="info" title="Información Adicional">
              <div className="tab-pane-card">
                <h5>Detalles adicionales</h5>
                <p>Se puede mostrar detalles adicionales del docente en esta sección.</p>
              </div>
            </Tab>
  
            <Tab eventKey="turnos" title="Disponibilidad Horaria">
              <div className="tab-pane-card">
                <h5 className="mb-4">Disponibilidad por Día</h5>
                <div className="table-responsive">
                  <table className="availability-table">
                    <thead>
                      <tr>
                        <th>Turno/Día</th>
                        {dias.map(dia => <th key={dia}>{dia}</th>)}
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><strong>Mañana</strong></td>
                        {dias.map((dia) => (
                          <td key={`${dia}-Mañana`}>
                            <label className="custom-checkbox">
                              <input
                                type="checkbox"
                                value={`${dia}-Mañana`}
                                checked={turnosSeleccionados.includes(`${dia}-Mañana`)}
                                onChange={() => handleCheckboxChange(`${dia}-Mañana`)}
                              />
                              <span className="checkmark"></span>
                            </label>
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td><strong>Tarde</strong></td>
                        {dias.map((dia) => (
                          <td key={`${dia}-Tarde`}>
                            <label className="custom-checkbox">
                              <input
                                type="checkbox"
                                value={`${dia}-Tarde`}
                                checked={turnosSeleccionados.includes(`${dia}-Tarde`)}
                                onChange={() => handleCheckboxChange(`${dia}-Tarde`)}
                              />
                              <span className="checkmark"></span>
                            </label>
                          </td>
                        ))}
                      </tr>
                    </tbody>
                  </table>
                </div>
                <Button className="btn-save-shifts" onClick={() => alert("Turnos guardados con éxito")}>
                  Guardar Cambios
                </Button>
              </div>
            </Tab>
          </Tabs>
        </div>
    );
};
  
export default DetallesDocente;