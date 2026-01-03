import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login from "./pages/Login";
import PrivateRoute from "./components/PrivateRoute";

// Importa tus páginas principales
import CalificacionesEstudiante from "./pages/estudiantes/CalificacionesEstudiante";
import AsignaturasEstudiante from "./pages/estudiantes/AsignaturasEstudiante";
import AsistenciasEstudiante from "./pages/estudiantes/AsistenciasEstudiante";
import MiDispositivoEstudiante from "./pages/estudiantes/MiDispositivoEstudiante";

import MisClases from "./pages/profesores/MisClases";
import DispositivosProfesor from "./pages/profesores/DispositivosProfesor";
import ConfiguracionProfesor from "./pages/profesores/ConfiguracionProfesor";
import EstadisticasProfesor from "./pages/profesores/EstadisticasProfesor";
import PreguntasProfesor from "./pages/profesores/PreguntasProfesor";

import UsuariosAdmin from "./pages/administrador/UsuariosAdmin";
import SalonesAdmin from "./pages/administrador/SalonesAdmin";
import ProfesoresAdmin from "./pages/administrador/ProfesoresAdmin";
import ReportesAdmin from "./pages/administrador/ReportesAdmin";
import ConfiguracionAdmin from "./pages/administrador/ConfiguracionAdmin";

function App() {
  const [count, setCount] = useState(0)

  return (
    <Router>
      <Routes>
        {/* Rutas públicas */}
        <Route path="/login" element={<Login />} />

        {/* Rutas protegidas para estudiantes */}
        <Route
          path="/estudiante/calificaciones"
          element={
            <PrivateRoute allowed={["estudiante"]}>
              <CalificacionesEstudiante />
            </PrivateRoute>
          }
        />
        <Route
          path="/estudiante/asignaturas"
          element={
            <PrivateRoute allowed={["estudiante"]}>
              <AsignaturasEstudiante />
            </PrivateRoute>
          }
        />
        <Route
          path="/estudiante/asistencias"
          element={
            <PrivateRoute allowed={["estudiante"]}>
              <AsistenciasEstudiante />
            </PrivateRoute>
          }
        />
        <Route
          path="/estudiante/dispositivo"
          element={
            <PrivateRoute allowed={["estudiante"]}>
              <MiDispositivoEstudiante />
            </PrivateRoute>
          }
        />

        {/* Rutas protegidas para profesores */}
        <Route
          path="/profesor/clases"
          element={
            <PrivateRoute allowed={["profesor"]}>
              <MisClases />
            </PrivateRoute>
          }
        />
        <Route
          path="/profesor/dispositivos"
          element={
            <PrivateRoute allowed={["profesor"]}>
              <DispositivosProfesor />
            </PrivateRoute>
          }
        />
        <Route
          path="/profesor/configuracion"
          element={
            <PrivateRoute allowed={["profesor"]}>
              <ConfiguracionProfesor />
            </PrivateRoute>
          }
        />
        <Route
          path="/profesor/estadisticas"
          element={
            <PrivateRoute allowed={["profesor"]}>
              <EstadisticasProfesor />
            </PrivateRoute>
          }
        />
        <Route
          path="/profesor/preguntas"
          element={
            <PrivateRoute allowed={["profesor"]}>
              <PreguntasProfesor />
            </PrivateRoute>
          }
        />

        {/* Rutas protegidas para admin */}
        <Route
          path="/admin/usuarios"
          element={
            <PrivateRoute allowed={["admin"]}>
              <UsuariosAdmin />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/salones"
          element={
            <PrivateRoute allowed={["admin"]}>
              <SalonesAdmin />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/profesores"
          element={
            <PrivateRoute allowed={["admin"]}>
              <ProfesoresAdmin />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/reportes"
          element={
            <PrivateRoute allowed={["admin"]}>
              <ReportesAdmin />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/configuracion"
          element={
            <PrivateRoute allowed={["admin"]}>
              <ConfiguracionAdmin />
            </PrivateRoute>
          }
        />

        {/* Ruta por defecto */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  )
}

export default App