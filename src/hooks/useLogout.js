import useLogout from "../../hooks/useLogout"; // Ajusta la ruta según tu estructura
import { useNavigate } from "react-router-dom";

export default function Sidebar() {
  const logout = useLogout();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    // ...resto del sidebar...
    <button
      onClick={handleLogout}
      className="w-full py-2 px-3 bg-gray-700 hover:bg-gray-600 rounded-lg transition flex items-center"
    >
      <i className="fas fa-sign-out-alt mr-2"></i> Cerrar Sesión
    </button>
    // ...resto del sidebar...
  );
}
