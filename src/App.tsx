import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

// Layout
import MainLayout from "./components/layout/MainLayout";

// Páginas
import Login from "./pages/Login/Login";
import Inicio from "./pages/Inicio/Inicio";
import Perfil from "./pages/Perfil/Perfil";
import VerDocentes from "./pages/VerDocentes/VerDocentes";
import DetallesDocente from "./pages/DetallesDocente/DetallesDocente";
import RegistrarHorarios from "./pages/RegistrarHorarios/RegistrarHorarios";
import CursoDetalle from "./pages/CursoDetalle/CursoDetalle";
import AcercaDe from "./pages/AcercaDe/AcercaDe";

import { cyclesData } from "./data/cycles";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route element={<MainLayout />}>
          <Route path="/Inicio" element={<Inicio />} />
          <Route path="/Perfil" element={<Perfil />} />
          <Route path="/VerDocentes" element={<VerDocentes />} />
          <Route path="/docente/:id" element={<DetallesDocente />} />
          <Route path="/RegistrarHorarios" element={<RegistrarHorarios />} />
          <Route path="/curso/:cycleId" element={<CursoDetalle cyclesData={cyclesData} />} />
          <Route path="/AcercaDe" element={<AcercaDe />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;