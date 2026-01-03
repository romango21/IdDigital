import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";

export default function ProfesoresAdmin() {
  const [profesores, setProfesores] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [formProfesor, setFormProfesor] = useState({ nombre: "", email: "", especialidad: "" });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    api.get("/profesores")
      .then(res => setProfesores(res.data))
      .catch(err => console.error(err));
  }, []);

  const abrirModalCrear = () => {
    setFormProfesor({ nombre: "", email: "", especialidad: "" });
    setEditMode(false);
    setModalOpen(true);
  };

  const abrirModalEditar = (prof) => {
    setFormProfesor({ nombre: prof.nombre, email: prof.email, especialidad: prof.especialidad });
    setEditId(prof.id);
    setEditMode(true);
    setModalOpen(true);
  };

  const crearProfesor = async (nuevoProfesor) => {
    try {
      const res = await api.post("/profesores", nuevoProfesor);
      setProfesores([...profesores, res.data]);
      alert("Profesor creado correctamente");
    } catch (err) {
      alert("Error al crear profesor");
    }
  };

  const editarProfesor = async (id, datosActualizados) => {
    try {
      const res = await api.put(`/profesores/${id}`, datosActualizados);
      setProfesores(profesores.map(p => p.id === id ? res.data : p));
      alert("Profesor actualizado");
    } catch (err) {
      alert("Error al actualizar profesor");
    }
  };

  const eliminarProfesor = async (id) => {
    try {
      await api.delete(`/profesores/${id}`);
      setProfesores(profesores.filter(p => p.id !== id));
      alert("Profesor eliminado");
    } catch (err) {
      alert("Error al eliminar profesor");
    }
  };

  const handleChange = (e) => {
    setFormProfesor({ ...formProfesor, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editMode) {
      await editarProfesor(editId, formProfesor);
    } else {
      await crearProfesor(formProfesor);
    }
    setModalOpen(false);
  };

  return (
    <div className="flex h-screen overflow-hidden bg-gray-100">
      {/* Sidebar */}
      <div className="sidebar bg-gray-800 text-white w-64 flex-shrink-0 hidden md:block">
        <div className="p-4 flex items-center space-x-2 border-b border-gray-700">
          <i className="fas fa-id-card text-2xl text-blue-400"></i>
          <h1 className="text-xl font-bold">ID Digital</h1>
        </div>
        <div className="p-4 border-b border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white">
                <i className="fas fa-user-shield"></i>
              </div>
              <span className="absolute -bottom-1 -right-1 bg-blue-600 text-white text-xs px-1 rounded-full">A</span>
            </div>
            <div>
              <p className="font-medium">Admin Principal</p>
              <p className="text-xs text-gray-400">Nivel de acceso: Máximo</p>
            </div>
          </div>
        </div>
        <nav className="p-4 space-y-2">
          <Link to="/admin/usuarios" className="block py-2 px-3 hover:bg-gray-700 rounded-lg transition">
            <i className="fas fa-users mr-2"></i> Usuarios
          </Link>
          <Link to="/admin/salones" className="block py-2 px-3 hover:bg-gray-700 rounded-lg transition">
            <i className="fas fa-door-open mr-2"></i> Salones
          </Link>
          <Link to="/admin/profesores" className="block py-2 px-3 bg-gray-700 rounded-lg transition">
            <i className="fas fa-chalkboard-teacher mr-2"></i> Profesores
          </Link>
          <Link to="/admin/reportes" className="block py-2 px-3 hover:bg-gray-700 rounded-lg transition">
            <i className="fas fa-chart-bar mr-2"></i> Reportes
          </Link>
          <Link to="/admin/configuracion" className="block py-2 px-3 hover:bg-gray-700 rounded-lg transition">
            <i className="fas fa-cog mr-2"></i> Configuración
          </Link>
        </nav>
        <div className="absolute bottom-0 w-full p-4 border-t border-gray-700">
          <button className="w-full py-2 px-3 bg-gray-700 hover:bg-gray-600 rounded-lg transition">
            <i className="fas fa-sign-out-alt mr-2"></i> Cerrar Sesión
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Top Navigation */}
        <header className="bg-white shadow-sm">
          <div className="px-4 py-3 flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <button className="md:hidden text-gray-600">
                <i className="fas fa-bars text-xl"></i>
              </button>
              <h2 className="text-xl font-bold text-gray-800">Gestión de Profesores</h2>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <button className="text-gray-600 hover:text-blue-500 relative">
                  <i className="fas fa-bell text-xl"></i>
                  <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>
              </div>
              <div className="relative">
                <button className="text-gray-600 hover:text-blue-500 relative">
                  <i className="fas fa-envelope text-xl"></i>
                  <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>
              </div>
              <div className="hidden md:block">
                <div className="flex items-center space-x-2">
                  <div className="relative">
                    <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white">
                      <i className="fas fa-user-shield"></i>
                    </div>
                    <span className="absolute -bottom-1 -right-1 bg-blue-600 text-white text-xs px-1 rounded-full">A</span>
                  </div>
                  <span className="font-medium">Admin</span>
                  <i className="fas fa-chevron-down text-xs"></i>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Teachers Management Page */}
        <div className="p-4">
          {/* Main Teachers Card */}
          <div className="bg-white rounded-lg p-6 shadow card-shadow mb-6">
            {/* Header with Actions */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Gestión de Profesores</h2>
                <p className="text-gray-600">Administra toda la información relacionada con los profesores</p>
              </div>
              <div className="flex space-x-3 mt-4 md:mt-0">
                <button onClick={abrirModalCrear} className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition flex items-center">
                  <i className="fas fa-plus mr-2"></i> Nuevo Profesor
                </button>
                <button className="px-4 py-2 border border-gray-300 hover:bg-gray-50 rounded-lg transition flex items-center">
                  <i className="fas fa-file-import mr-2"></i> Importar
                </button>
                <button className="px-4 py-2 border border-gray-300 hover:bg-gray-50 rounded-lg transition flex items-center">
                  <i className="fas fa-file-export mr-2"></i> Exportar
                </button>
              </div>
            </div>
            {/* Aquí puedes seguir migrando la tabla/lista de profesores y acciones */}
            {profesores.map(prof => (
              <div key={prof.id} className="bg-white rounded-xl shadow p-4 mb-4">
                <h4 className="font-bold">{prof.nombre}</h4>
                <p>Especialidad: {prof.especialidad}</p>
                <p>Email: {prof.email}</p>
                <button onClick={() => abrirModalEditar(prof)} className="text-blue-600 hover:text-blue-900 mr-2">Editar</button>
                <button onClick={() => eliminarProfesor(prof.id)} className="text-red-600 hover:text-red-900">Eliminar</button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
            <h3 className="text-xl font-bold mb-4">{editMode ? "Editar Profesor" : "Nuevo Profesor"}</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium">Nombre</label>
                <input
                  type="text"
                  name="nombre"
                  value={formProfesor.nombre}
                  onChange={handleChange}
                  className="w-full border rounded px-3 py-2"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formProfesor.email}
                  onChange={handleChange}
                  className="w-full border rounded px-3 py-2"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Especialidad</label>
                <input
                  type="text"
                  name="especialidad"
                  value={formProfesor.especialidad}
                  onChange={handleChange}
                  className="w-full border rounded px-3 py-2"
                  required
                />
              </div>
              <div className="flex justify-end space-x-2">
                <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 bg-gray-300 rounded">Cancelar</button>
                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">{editMode ? "Guardar" : "Crear"}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
