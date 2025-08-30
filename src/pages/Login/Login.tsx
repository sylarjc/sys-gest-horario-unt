import { useState, FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import { usuarios } from "../../data/usuarios";

function Login() {
  const navigate = useNavigate();
  const [usuario, setUsuario] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [error, setError] = useState<string | null>(null);


  const handleLogin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const usuarioValido = usuarios.find(
      (user) => user.username === usuario && user.password === contrasena
    );

    if (usuarioValido) {
      setError(null);
      localStorage.setItem("user", JSON.stringify(usuarioValido));
      navigate("/Inicio");
    } else {
      setError("Usuario o contraseña incorrectos");
    }
  };

  return (
    <div className="login-page-wrapper">
      <div className="login-container">
        {/* --- PANEL IZQUIERDO: BRANDING (el logo y eso) --- */}
        <div className="col-lg-6 d-none d-lg-flex login-branding-panel">
          <img
            src="/Universidad_Nacional_de_Trujillo_-_Per%C3%BA_vector_logo.png"
            alt="Logo UNT"
            className="logo"
          />
          <h1>Sistema de Gestión de Horarios</h1>
          <p>Universidad Nacional de Trujillo</p>
        </div>

        {/* --- PANEL DERECHO: FORMULARIO DE LOGIN --- */}
        <div className="col-lg-6 col-12 login-form-panel">
          <h2>Bienvenido de nuevo</h2>
          <p className="subtitle">Inicia sesión para acceder al sistema.</p>

          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label htmlFor="usuario">Usuario</label>
              <input
                type="text"
                id="usuario"
                className="form-control form-control-custom"
                value={usuario}
                onChange={(e) => setUsuario(e.target.value)}
                placeholder="Ingresa tu usuario"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contrasena">Contraseña</label>
              <input
                type="password"
                id="contrasena"
                className="form-control form-control-custom"
                value={contrasena}
                onChange={(e) => setContrasena(e.target.value)}
                placeholder="••••••••••"
                required
              />
            </div>
            
            {error && <div className="alert alert-danger p-2 mb-3">{error}</div>}

            <div className="d-flex justify-content-end mb-4">
               <a href="#!" className="forgot-password-link">
                 ¿Olvidaste tu contraseña?
               </a>
            </div>

            <button type="submit" className="btn-login">
              Iniciar Sesión
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;