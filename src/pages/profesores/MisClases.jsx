import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";

const MisClases = () => {
  const [clases, setClases] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [formClase, setFormClase] = useState({ nombre: "", horario: "", estado: "activa" });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    const email = localStorage.getItem("usuarioEmail");
    api.get(`/clases?profesor=${email}`)
      .then(res => setClases(res.data))
      .catch(err => console.error(err));
  }, []);

  const crearClase = async (nuevaClase) => {
    try {
      const res = await api.post("/clases", nuevaClase);
      setClases([...clases, res.data]);
      alert("Clase creada correctamente");
    } catch (err) {
      alert("Error al crear clase");
    }
  };

  const editarClase = async (id, datosActualizados) => {
    try {
      const res = await api.put(`/clases/${id}`, datosActualizados);
      setClases(clases.map(c => c.id === id ? res.data : c));
      alert("Clase actualizada");
    } catch (err) {
      alert("Error al actualizar clase");
    }
  };

  const eliminarClase = async (id) => {
    try {
      await api.delete(`/clases/${id}`);
      setClases(clases.filter(c => c.id !== id));
      alert("Clase eliminada");
    } catch (err) {
      alert("Error al eliminar clase");
    }
  };

  const abrirModalCrear = () => {
    setFormClase({ nombre: "", horario: "", estado: "activa" });
    setEditMode(false);
    setModalOpen(true);
  };

  const abrirModalEditar = (clase) => {
    setFormClase({ nombre: clase.nombre, horario: clase.horario, estado: clase.estado });
    setEditId(clase.id);
    setEditMode(true);
    setModalOpen(true);
  };

  const handleChange = (e) => {
    setFormClase({ ...formClase, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editMode) {
      await editarClase(editId, formClase);
    } else {
      await crearClase(formClase);
    }
    setModalOpen(false);
  };

  return (
    <div className="flex h-screen overflow-hidden bg-gray-100">
      {/* Sidebar */}
      <aside className="sidebar text-white w-64 flex-shrink-0 hidden md:block bg-gray-900">
        <div className="p-4 flex items-center space-x-2 border-b border-gray-700">
          <i className="fas fa-id-card text-2xl text-blue-400"></i>
          <h1 className="text-xl font-bold">ID Digital</h1>
        </div>
        <div className="p-4 border-b border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center">
              <i className="fas fa-user text-white"></i>
            </div>
            <div>
              <p className="font-medium">Prof. Carlos Pérez</p>
              <p className="text-xs text-gray-400">Matemáticas - Física</p>
            </div>
          </div>
        </div>
        <nav className="p-4 space-y-2">
          <Link to="/profesor/clases" className="block py-2 px-3 bg-gray-700 rounded-lg text-blue-400">
            <i className="fas fa-users mr-2"></i> Mis Clases
          </Link>
          <Link to="/profesor/preguntas" className="block py-2 px-3 hover:bg-gray-700 rounded-lg transition">
            <i className="fas fa-question-circle mr-2"></i> Preguntas
          </Link>
          <Link to="/profesor/estadisticas" className="block py-2 px-3 hover:bg-gray-700 rounded-lg transition">
            <i className="fas fa-chart-bar mr-2"></i> Estadísticas
          </Link>
          <Link to="/profesor/dispositivos" className="block py-2 px-3 hover:bg-gray-700 rounded-lg transition">
            <i className="fas fa-id-card mr-2"></i> Dispositivos
          </Link>
          <Link to="/profesor/configuracion" className="block py-2 px-3 hover:bg-gray-700 rounded-lg transition">
            <i className="fas fa-cog mr-2"></i> Configuración
          </Link>
        </nav>
        <div className="absolute bottom-0 w-full p-4 border-t border-gray-700">
          <button className="w-full py-2 px-3 bg-gray-700 hover:bg-gray-600 rounded-lg transition">
            <i className="fas fa-sign-out-alt mr-2"></i> Cerrar Sesión
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {/* Top Navigation */}
        <header className="bg-white shadow-sm">
          <div className="px-4 py-3 flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <button className="md:hidden text-gray-600">
                <i className="fas fa-bars text-xl"></i>
              </button>
              <h2 className="text-xl font-bold text-gray-800">Mis Clases</h2>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <button className="text-gray-600 hover:text-blue-500">
                  <i className="fas fa-bell text-xl"></i>
                  <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>
              </div>
              <div className="hidden md:block">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white">
                    <i className="fas fa-user"></i>
                  </div>
                  <span className="font-medium">Prof. Pérez</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Tabs Navigation */}
        <div className="flex border-b border-gray-200 mb-6 px-4 pt-4">
          <button className="px-4 py-2 font-medium border-b-2 border-blue-500 text-blue-600">
            Todas las Clases
          </button>
          <button className="px-4 py-2 font-medium text-gray-500 hover:text-blue-500 transition">
            Activas
          </button>
          <button className="px-4 py-2 font-medium text-gray-500 hover:text-blue-500 transition">
            Archivadas
          </button>
          <button className="px-4 py-2 font-medium text-gray-500 hover:text-blue-500 transition">
            Grupos
          </button>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4 px-4">
          <div className="relative w-full md:w-64">
            <input
              type="text"
              placeholder="Buscar clase..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <i className="fas fa-search absolute left-3 top-3 text-gray-400"></i>
          </div>
          <div className="flex space-x-2 w-full md:w-auto">
            <select className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>Filtrar por materia</option>
              <option>Matemáticas</option>
              <option>Física</option>
              <option>Álgebra</option>
            </select>
            <button onClick={abrirModalCrear} className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition">
              <i className="fas fa-plus mr-1"></i> Nueva Clase
            </button>
          </div>
        </div>

        {/* Classes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6 px-4">
          {clases.map(clase => (
            <div key={clase.id} className="class-card bg-white rounded-lg overflow-hidden shadow">
              <div className="bg-blue-700 p-4 text-white">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-lg">{clase.nombre}</h3>
                    <p className="text-sm opacity-90">{clase.horario}</p>
                  </div>
                  <span className="bg-white text-blue-600 text-xs px-2 py-1 rounded-full">{clase.estado}</span>
                </div>
              </div>
              <div className="p-4">
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <p className="text-gray-500 text-sm">Estudiantes</p>
                    <p className="font-medium">28</p>
                  </div>
                  {/* Puedes agregar más información aquí */}
                </div>
                <button onClick={() => abrirModalEditar(clase)} className="text-blue-600 hover:text-blue-900 mr-2">Editar</button>
                <button onClick={() => eliminarClase(clase.id)} className="text-red-600 hover:text-red-900">Eliminar</button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {modalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
            <h3 className="text-xl font-bold mb-4">{editMode ? "Editar Clase" : "Nueva Clase"}</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium">Nombre</label>
                <input
                  type="text"
                  name="nombre"
                  value={formClase.nombre}
                  onChange={handleChange}
                  className="w-full border rounded px-3 py-2"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Horario</label>
                <input
                  type="text"
                  name="horario"
                  value={formClase.horario}
                  onChange={handleChange}
                  className="w-full border rounded px-3 py-2"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Estado</label>
                <select
                  name="estado"
                  value={formClase.estado}
                  onChange={handleChange}
                  className="w-full border rounded px-3 py-2"
                  required
                >
                  <option value="activa">Activa</option>
                  <option value="archivada">Archivada</option>
                </select>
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
};

export default MisClases;
