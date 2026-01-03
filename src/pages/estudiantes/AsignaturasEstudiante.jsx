import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";

export default function AsignaturasEstudiante() {
    const [asignaturas, setAsignaturas] = useState([]);
    const [modalOpen, setModalOpen] = useState(false);
    const [editMode, setEditMode] = useState(false);
    const [formAsignatura, setFormAsignatura] = useState({ nombre: "", profesor: "", progreso: "" });
    const [editId, setEditId] = useState(null);

    useEffect(() => {
        const email = localStorage.getItem("usuarioEmail");
        api.get(`/asignaturas?estudiante=${email}`)
            .then(res => setAsignaturas(res.data))
            .catch(err => console.error(err));
    }, []);

    const crearAsignatura = async (nuevaAsignatura) => {
        try {
            const res = await api.post("/asignaturas", nuevaAsignatura);
            setAsignaturas([...asignaturas, res.data]);
            alert("Asignatura creada correctamente");
        } catch (err) {
            alert("Error al crear asignatura");
        }
    };

    const editarAsignatura = async (id, datosActualizados) => {
        try {
            const res = await api.put(`/asignaturas/${id}`, datosActualizados);
            setAsignaturas(asignaturas.map(a => a.id === id ? res.data : a));
            alert("Asignatura actualizada");
        } catch (err) {
            alert("Error al actualizar asignatura");
        }
    };

    const eliminarAsignatura = async (id) => {
        try {
            await api.delete(`/asignaturas/${id}`);
            setAsignaturas(asignaturas.filter(a => a.id !== id));
            alert("Asignatura eliminada");
        } catch (err) {
            alert("Error al eliminar asignatura");
        }
    };

    const abrirModalCrear = () => {
        setFormAsignatura({ nombre: "", profesor: "", progreso: "" });
        setEditMode(false);
        setModalOpen(true);
    };

    const abrirModalEditar = (asig) => {
        setFormAsignatura({ nombre: asig.nombre, profesor: asig.profesor, progreso: asig.progreso });
        setEditId(asig.id);
        setEditMode(true);
        setModalOpen(true);
    };

    const handleChange = (e) => {
        setFormAsignatura({ ...formAsignatura, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (editMode) {
            await editarAsignatura(editId, formAsignatura);
        } else {
            await crearAsignatura(formAsignatura);
        }
        setModalOpen(false);
    };

    return (
      <div className="flex bg-gray-100 min-h-screen">
        {/* Sidebar */}
        <aside className="bg-white shadow-lg w-72 h-screen fixed flex flex-col justify-between">
          <div>
            <div className="p-4 flex items-center justify-between border-b">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center text-white">
                  <i className="fas fa-graduation-cap text-xl"></i>
                </div>
                <span className="ml-3 font-bold text-lg">ID Digital</span>
              </div>
              <button className="text-gray-500 hover:text-gray-700">
                <i className="fas fa-chevron-left"></i>
              </button>
            </div>
            <div className="p-4">
              <div className="flex items-center mb-8">
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                  <i className="fas fa-user text-blue-500"></i>
                </div>
                <div className="ml-3">
                  <p className="font-medium">María López</p>
                  <p className="text-xs text-gray-500">10°A</p>
                </div>
              </div>
              <nav className="mt-6">
                <Link to="/estudiante/calificaciones" className="flex items-center px-4 py-3 text-gray-600 hover:bg-blue-50 rounded-lg mb-2">
                  <i className="fas fa-star text-blue-500 mr-3"></i>
                  <span>Calificaciones</span>
                </Link>
                <Link to="/estudiante/asignaturas" className="flex items-center px-4 py-3 bg-blue-50 text-blue-600 rounded-lg mb-2">
                  <i className="fas fa-book text-blue-500 mr-3"></i>
                  <span>Asignaturas</span>
                </Link>
                <Link to="/estudiante/asistencias" className="flex items-center px-4 py-3 text-gray-600 hover:bg-blue-50 rounded-lg mb-2">
                  <i className="fas fa-user-check text-blue-500 mr-3"></i>
                  <span>Asistencia</span>
                </Link>
                <Link to="/estudiante/dispositivo" className="flex items-center px-4 py-3 text-gray-600 hover:bg-blue-50 rounded-lg mb-2">
                  <i className="fas fa-id-card text-blue-500 mr-3"></i>
                  <span>Mi Dispositivo</span>
                </Link>
              </nav>
            </div>
          </div>
          <div className="p-4 border-t">
            <a href="#" className="flex items-center px-4 py-3 text-gray-600 hover:bg-blue-50 rounded-lg">
              <i className="fas fa-sign-out-alt text-blue-500 mr-3"></i>
              <span>Cerrar sesión</span>
            </a>
          </div>
        </aside>
  
        {/* Main Content */}
        <main className="flex-1 ml-72">
          <div className="max-w-7xl mx-auto px-4 py-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
              <div>
                <h1 className="text-3xl font-bold text-gray-800">Mis Asignaturas</h1>
                <p className="text-gray-600">Consulta información detallada de tus asignaturas</p>
              </div>
              <div className="mt-4 md:mt-0 flex items-center space-x-4">
                <div className="bg-white px-4 py-2 rounded-lg shadow-sm flex items-center">
                  <i className="fas fa-user-graduate text-blue-500 mr-2"></i>
                  <span className="font-medium">María López - 10°A</span>
                </div>
              </div>
            </div>
  
            {/* Tabs */}
            <div className="flex border-b mb-6">
              <button className="px-4 py-2 font-medium text-gray-600 hover:text-blue-500">
                <i className="fas fa-list mr-2"></i> Todas
              </button>
              <button className="px-4 py-2 font-medium text-gray-600 hover:text-blue-500 active-tab">
                <i className="fas fa-star mr-2"></i> Destacadas
              </button>
              <button className="px-4 py-2 font-medium text-gray-600 hover:text-blue-500">
                <i className="fas fa-clock mr-2"></i> Próximas
              </button>
              <button className="px-4 py-2 font-medium text-gray-600 hover:text-blue-500">
                <i className="fas fa-check-circle mr-2"></i> Completadas
              </button>
            </div>
  
            {/* Subject Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {asignaturas.map(asig => (
                <div key={asig.id} className="bg-white rounded-xl shadow p-4 mb-4">
                  <h3 className="text-xl font-bold">{asig.nombre}</h3>
                  <p>Profesor: {asig.profesor}</p>
                  <p>Progreso: {asig.progreso}%</p>
                  <button onClick={() => abrirModalEditar(asig)} className="text-blue-600 hover:text-blue-900 mr-2">Editar</button>
                  <button onClick={() => eliminarAsignatura(asig.id)} className="text-red-600 hover:text-red-900">Eliminar</button>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
            <h3 className="text-xl font-bold mb-4">{editMode ? "Editar Asignatura" : "Nueva Asignatura"}</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium">Nombre</label>
                <input
                  type="text"
                  name="nombre"
                  value={formAsignatura.nombre}
                  onChange={handleChange}
                  className="w-full border rounded px-3 py-2"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Profesor</label>
                <input
                  type="text"
                  name="profesor"
                  value={formAsignatura.profesor}
                  onChange={handleChange}
                  className="w-full border rounded px-3 py-2"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Progreso (%)</label>
                <input
                  type="number"
                  name="progreso"
                  value={formAsignatura.progreso}
                  onChange={handleChange}
                  className="w-full border rounded px-3 py-2"
                  min="0"
                  max="100"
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

      <button onClick={abrirModalCrear} className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition flex items-center">
        <i className="fas fa-plus mr-2"></i> Nueva Asignatura
      </button>
    );
  }