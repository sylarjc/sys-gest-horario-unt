import { Link } from "react-router-dom";
import "./Perfil.css"; 

// Iconos para un mejor aspecto visual
import { BsEnvelope, BsPhone, BsBuilding, BsClock } from "react-icons/bs";

const Perfil = () => {
  // --- Lógica para cargar datos del usuario dinámicamente ---
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  if (!user || !user.username) {
    // Retorna un mensaje de error si no se encuentra el usuario
    return (
      <div className="perfil-container">
        <h2>No se encontró el usuario. Por favor, inicie sesión de nuevo.</h2>
      </div>
    );
  }

  // Objeto para almacenar los datos del perfil, con valores por defecto
  let profileData = {
    name: "Usuario Desconocido",
    email: "No disponible",
    telefono: "No disponible",
    oficina: "No disponible",
    horario: "No disponible",
    cargo: "Cargo no disponible",
  };

  // Llenamos los datos según el usuario logueado
  switch (user.username) {
    case "admin":
      profileData = {
        name: "Administrador",
        email: "admin@unt.edu.pe",
        telefono: "+51 999 999 999",
        oficina: "Oficina Central - Dirección General",
        horario: "Lunes a Viernes, 09:00 AM - 5:00 PM",
        cargo: "Administrador del Sistema",
      };
      break;
    case "JackelineFigueroa":
      profileData = {
        name: "Jackeline Figueroa Toledo",
        email: "jfigueroat@unt.edu.pe",
        telefono: "+51 999 999 999",
        oficina: "Secretaría - Escuela de Informática",
        horario: "Lunes a Viernes, 07:00 AM - 1:00 PM",
        cargo: "Personal Administrativo",
      };
      break;
    case "director":
      profileData = {
        name: "Jose Gabriel Cruz Silva",
        email: "jcruzs@unt.edu.pe",
        telefono: "+51 999 999 999",
        oficina: "Dirección de escuela - Escuela de Informática",
        horario: "Lunes a Viernes, 07:00 AM - 4:00 PM",
        cargo: "Director de Escuela",
      };
      break;
  }

  return (
    <div className="perfil-container">
      <div className="profile-card">
        {/* --- Encabezado con imagen de perfil --- */}
        <div className="profile-header">
          <img
            src="/Universidad_Nacional_de_Trujillo_-_Per%C3%BA_vector_logo.png"
            alt="Imagen de perfil"
            className="profile-picture"
          />
        </div>

        {/* --- Cuerpo con nombre, rol e información --- */}
        <div className="profile-body">
          <h2 className="profile-name">{profileData.name}</h2>
          <p className="profile-role">{profileData.cargo}</p>

          <div className="profile-info">
            <h5>Información Personal</h5>
            <ul className="info-list">
              <li>
                <span className="info-icon"><BsEnvelope /></span>
                <strong>Email:</strong>&nbsp;{profileData.email}
              </li>
              <li>
                <span className="info-icon"><BsPhone /></span>
                <strong>Teléfono:</strong>&nbsp;{profileData.telefono}
              </li>
              <li>
                <span className="info-icon"><BsBuilding /></span>
                <strong>Oficina:</strong>&nbsp;{profileData.oficina}
              </li>
              <li>
                <span className="info-icon"><BsClock /></span>
                <strong>Horario:</strong>&nbsp;{profileData.horario}
              </li>
            </ul>
          </div>

          <Link to="" className="btn-edit-profile">
            Editar Perfil
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Perfil;