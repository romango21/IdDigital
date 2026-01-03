import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";

export default function PreguntasProfesor() {
  const [preguntas, setPreguntas] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ texto: "", opciones: ["", "", "", ""], correcta: "" });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchPreguntas();
  }, []);

  const fetchPreguntas = () => {
    const email = localStorage.getItem("usuarioEmail");
    api.get(`/preguntas?profesor=${email}`)
      .then(res => setPreguntas(res.data))
      .catch(err => console.error(err));
  };

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleOpcionChange = (idx, value) => {
    const nuevasOpciones = [...form.opciones];
    nuevasOpciones[idx] = value;
    setForm({ ...form, opciones: nuevasOpciones });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (editId) {
      await api.put(`/preguntas/${editId}`, form);
    } else {
      await api.post("/preguntas", form);
    }
    setShowModal(false);
    setForm({ texto: "", opciones: ["", "", "", ""], correcta: "" });
    setEditId(null);
    fetchPreguntas();
  };

  const handleEdit = pregunta => {
    setForm({
      texto: pregunta.texto,
      opciones: pregunta.opciones,
      correcta: pregunta.correcta
    });
    setEditId(pregunta.id);
    setShowModal(true);
  };

  const handleDelete = async id => {
    await api.delete(`/preguntas/${id}`);
    fetchPreguntas();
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
            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white">
              <i className="fas fa-user"></i>
            </div>
            <div>
              <p className="font-medium">Prof. Carlos Pérez</p>
              <p className="text-xs text-gray-400">Matemáticas - Física</p>
            </div>
          </div>
        </div>
        <nav className="p-4 space-y-2">
          <Link to="/profesor/clases" className="block py-2 px-3 hover:bg-gray-700 rounded-lg transition">
            <i className="fas fa-users mr-2"></i> Mis Clases
          </Link>
          <Link to="/profesor/preguntas" className="block py-2 px-3 bg-gray-700 rounded-lg text-blue-400">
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
              <h2 className="text-xl font-bold text-gray-800">Banco de Preguntas</h2>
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

        {/* Main Content Area */}
        <main className="p-4">
          {/* Tabs Navigation */}
          <div className="flex border-b border-gray-200 mb-6">
            <button className="px-4 py-2 font-medium active-tab">
              <i className="fas fa-box-archive mr-2"></i> Mis Preguntas
            </button>
            <button className="px-4 py-2 font-medium text-gray-500 hover:text-blue-500 transition">
              <i className="fas fa-share-alt mr-2"></i> Compartidas
            </button>
            <button className="px-4 py-2 font-medium text-gray-500 hover:text-blue-500 transition">
              <i className="fas fa-layer-group mr-2"></i> Plantillas
            </button>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
            <div className="flex space-x-3">
              <button
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center transition"
                onClick={() => { setShowModal(true); setEditId(null); setForm({ texto: "", opciones: ["", "", "", ""], correcta: "" }); }}
              >
                <i className="fas fa-plus mr-2"></i> Nueva Pregunta
              </button>
              <button className="bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-lg flex items-center transition">
                <i className="fas fa-file-import mr-2"></i> Importar
              </button>
              <button className="bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-lg flex items-center transition">
                <i className="fas fa-file-export mr-2"></i> Exportar
              </button>
            </div>
            <div className="flex space-x-2 w-full md:w-auto">
              <select className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="all">Todas las materias</option>
                <option value="math">Matemáticas</option>
                <option value="physics">Física</option>
                <option value="algebra">Álgebra</option>
              </select>
              <select className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="all">Todos los niveles</option>
                <option value="easy">Fácil</option>
                <option value="medium">Medio</option>
                <option value="hard">Difícil</option>
              </select>
              <div className="relative">
                <input type="text" placeholder="Buscar..." className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                <span className="absolute left-3 top-2.5 text-gray-400">
                  <i className="fas fa-search"></i>
                </span>
              </div>
            </div>
          </div>

          {/* Modal para crear/editar */}
          {showModal && (
            <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
              <form
                className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md"
                onSubmit={handleSubmit}
              >
                <h3 className="font-bold mb-4">{editId ? "Editar Pregunta" : "Nueva Pregunta"}</h3>
                <input
                  name="texto"
                  value={form.texto}
                  onChange={handleChange}
                  placeholder="Texto de la pregunta"
                  className="w-full mb-2 p-2 border rounded"
                  required
                />
                {form.opciones.map((op, idx) => (
                  <input
                    key={idx}
                    value={op}
                    onChange={e => handleOpcionChange(idx, e.target.value)}
                    placeholder={`Opción ${String.fromCharCode(65 + idx)}`}
                    className="w-full mb-2 p-2 border rounded"
                    required
                  />
                ))}
                <input
                  name="correcta"
                  value={form.correcta}
                  onChange={handleChange}
                  placeholder="Respuesta correcta (A, B, C, D)"
                  className="w-full mb-2 p-2 border rounded"
                  required
                />
                <div className="flex justify-end space-x-2">
                  <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 bg-gray-300 rounded">Cancelar</button>
                  <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded">{editId ? "Actualizar" : "Crear"}</button>
                </div>
              </form>
            </div>
          )}

          {/* Lista de preguntas */}
          {preguntas.map(preg => (
            <div key={preg.id} className="bg-white rounded-xl shadow p-4 mb-4">
              <h4 className="font-bold">{preg.texto}</h4>
              <p>Opciones: {preg.opciones.join(", ")}</p>
              <p>Correcta: {preg.correcta}</p>
              <p>Fecha: {preg.fecha}</p>
              <div className="flex space-x-2 mt-2">
                <button onClick={() => handleEdit(preg)} className="px-3 py-1 bg-yellow-400 text-white rounded">Editar</button>
                <button onClick={() => handleDelete(preg.id)} className="px-3 py-1 bg-red-500 text-white rounded">Eliminar</button>
              </div>
            </div>
          ))}
        </main>
      </div>
    </div>
  );
}
