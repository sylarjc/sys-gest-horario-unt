import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { docentes } from "../../data/docentes";
import { Cycle } from "../../types";
import "./CursoDetalle.css";

type CursoDetalleProps = {
  cyclesData: Cycle[];
};

const CursoDetalle: React.FC<CursoDetalleProps> = ({ cyclesData }) => {
  const { cycleId } = useParams<{ cycleId: string }>();
  const cycle = cyclesData.find((c) => c.roman === cycleId);

  const [schedule, setSchedule] = useState<{
    [key: string]: { course: string; color: string; docente?: string };
  }>({});
  const [selectedDocente, setSelectedDocente] = useState<string>("");
  const [selectedCourse, setSelectedCourse] = useState("");
  const [selectedCourseType, setSelectedCourseType] = useState("Teoría");
  const [selectedDay, setSelectedDay] = useState("Lunes");
  const [selectedStartTime, setSelectedStartTime] = useState("7:00");

  useEffect(() => {
    if (cycle && cycle.courses.length > 0 && !selectedCourse) {
      setSelectedCourse(cycle.courses[0].name);
    }
  }, [cycle, selectedCourse]);

  if (!cycle) {
    return (
      <div className="cd-page-container">
        <p>Ciclo no encontrado.</p>
      </div>
    );
  }

  const days = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"];
  const hours = [
    "7:00",
    "8:00",
    "9:00",
    "10:00",
    "11:00",
    "12:00",
    "13:00",
    "14:00",
    "15:00",
    "16:00",
    "17:00",
    "18:00",
    "19:00",
    "20:00",
  ];

  const generateColorForCourse = (courseName: string) => {
    let hash = 0;
    for (let i = 0; i < courseName.length; i++)
      hash = courseName.charCodeAt(i) + ((hash << 5) - hash);
    let color = "#";
    for (let i = 0; i < 3; i++)
      color += ("00" + ((hash >> (i * 8)) & 0xff).toString(16)).slice(-2);
    return color;
  };

  const handleAssignCourse = () => {
    const selectedCourseData = cycle.courses.find(
      (c) => c.name === selectedCourse
    );
    if (!selectedCourseData) {
      return alert("Por favor, selecciona un curso válido.");
    }
    const hoursRequired =
      selectedCourseType === "Teoría"
        ? selectedCourseData.theoreticalHours
        : selectedCourseType === "Práctica"
        ? selectedCourseData.practicalHours
        : selectedCourseType === "Laboratorio"
        ? selectedCourseData.laboratoryHours
        : 0;
    const courseTypeIdentifier = `${selectedCourse} (${selectedCourseType[0]})`;
    const hoursAlreadyScheduled = Object.values(schedule).filter(
      (cell) => cell.course === courseTypeIdentifier
    ).length;
    if (hoursAlreadyScheduled >= hoursRequired) {
      return alert(
        `Todas las horas de '${selectedCourseType}' para el curso '${selectedCourse}' ya han sido asignadas.`
      );
    }
    if (hoursRequired <= 0) {
      return alert(
        `El tipo '${selectedCourseType}' no tiene horas asignadas para este curso.`
      );
    }
    const startIndex = hours.indexOf(selectedStartTime);
    if (startIndex + hoursRequired > hours.length) {
      return alert("El curso excede el horario disponible del día.");
    }
    for (let i = 0; i < hoursRequired; i++) {
      const targetHour = hours[startIndex + i];
      const key = `${selectedDay}-${targetHour}`;
      if (targetHour === "13:00") {
        return alert(
          "No se puede asignar un curso durante la hora de receso (13:00)."
        );
      }
      if (schedule[key]) {
        return alert(
          `El horario de ${targetHour} el día ${selectedDay} ya está ocupado por "${schedule[key].course}".`
        );
      }
    }
    const newSchedule = { ...schedule };
    const color = generateColorForCourse(selectedCourse);
    for (let i = 0; i < hoursRequired; i++) {
      const key = `${selectedDay}-${hours[startIndex + i]}`;
      const assignment: { course: string; color: string; docente?: string } = {
        course: courseTypeIdentifier,
        color,
      };
      if (selectedDocente) {
        assignment.docente = selectedDocente;
      }
      newSchedule[key] = assignment;
    }
    setSchedule(newSchedule);
    setSelectedDocente("");
  };

  const isInformaticaCourse = (course: { department: string }) =>
    course.department === "Informática";

  return (
    <div className="cd-page-container">
      <header className="cd-header">
        <h2 className="cd-title">Cursos del Ciclo {cycle.roman}</h2>
        <h4 className="cd-subtitle">
          {cycle.year} - {cycle.period} - Año académico {cycle.academicYear}
        </h4>
      </header>

      <section className="cd-card">
        <h4>Lista de Cursos</h4>
        <div className="cd-table-wrapper">
          <table className="cd-course-table">
            <thead>
              <tr>
                <th>#</th>
                <th>ID</th>
                <th>Nombre</th>
                <th>Tipo</th>
                <th>HT</th>
                <th>HP</th>
                <th>HL</th>
                <th>CR</th>
                <th>Dpto.</th>
              </tr>
            </thead>
            <tbody>
              {cycle.courses.map((course, index) => (
                <tr key={course.id}>
                  <td>{index + 1}</td>
                  <td>{course.id}</td>
                  <td>{course.name}</td>
                  <td>{course.courseType}</td>
                  <td>{course.theoreticalHours}</td>
                  <td>{course.practicalHours}</td>
                  <td>{course.laboratoryHours}</td>
                  <td>{course.credits}</td>
                  <td>{course.department}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="cd-card">
        <h4>Asignar Curso al Calendario</h4>
        <div className="cd-form">
          <div className="cd-form-group">
            <label>Curso</label>
            <select
              className="cd-select"
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
            >
              {cycle.courses.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <div className="cd-form-group">
            <label>Tipo</label>
            <select
              className="cd-select"
              value={selectedCourseType}
              onChange={(e) => setSelectedCourseType(e.target.value)}
            >
              <option>Teoría</option>
              <option>Práctica</option>
              <option>Laboratorio</option>
            </select>
          </div>
          <div className="cd-form-group">
            <label>Día</label>
            <select
              className="cd-select"
              value={selectedDay}
              onChange={(e) => setSelectedDay(e.target.value)}
            >
              {days.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
          </div>
          <div className="cd-form-group">
            <label>Hora Inicio</label>
            <select
              className="cd-select"
              value={selectedStartTime}
              onChange={(e) => setSelectedStartTime(e.target.value)}
            >
              {hours.map((h) => h !== "13:00" && <option key={h}>{h}</option>)}
            </select>
          </div>
          <div className="cd-form-group">
            <label>Docente</label>
            <select
              className="cd-select"
              value={selectedDocente}
              onChange={(e) => setSelectedDocente(e.target.value)}
              disabled={
                !isInformaticaCourse(
                  cycle.courses.find((c) => c.name === selectedCourse) || {
                    department: "",
                  }
                )
              }
            >
              <option value="">Seleccionar...</option>
              {docentes.map((d) => (
                <option key={d.id} value={d.nombre}>
                  {d.nombre}
                </option>
              ))}
            </select>
          </div>
        </div>
        <button className="cd-btn-assign" onClick={handleAssignCourse}>
          Aplicar
        </button>
      </section>

      <section className="cd-card">
        <h4>Calendario del Ciclo</h4>
        <div className="cd-table-wrapper">
          <table className="cd-calendar">
            <thead>
              <tr>
                <th>Hora/Día</th>
                {days.map((d) => (
                  <th key={d}>{d}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {hours.map((hour) => (
                <tr key={hour}>
                  <td>{hour}</td>
                  {days.map((day) => {
                    const key = `${day}-${hour}`;
                    const cellData = schedule[key];
                    return (
                      <td key={key}>
                        <div
                          className={`cd-calendar-cell ${
                            cellData ? "assigned" : ""
                          } ${hour === "13:00" ? "recess" : ""}`}
                          style={{ backgroundColor: cellData?.color }}
                        >
                          {cellData ? (
                            <>
                              <div className="cd-course-name">
                                {cellData.course}
                              </div>
                              {cellData.docente && (
                                <div className="cd-docente-name">
                                  {cellData.docente}
                                </div>
                              )}
                            </>
                          ) : hour === "13:00" ? (
                            "RECESO"
                          ) : (
                            ""
                          )}
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default CursoDetalle;
