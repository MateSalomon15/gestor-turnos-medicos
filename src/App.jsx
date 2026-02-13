import { useEffect, useState } from "react";
import { turnosMock } from "./data/turnosMock";
import TurnoList from "./components/TurnoList";
import TurnoForm from "./components/TurnoForm";

function App() {
  const [turnos, setTurnos] = useState(() => {
  const guardados = localStorage.getItem("turnos");
  return guardados ? JSON.parse(guardados) : turnosMock;
});
  const [filtro, setFiltro] = useState("todos");

  const agregarTurno = (turno) => {
    setTurnos((prev) => [turno, ...prev]);
    setFiltro("todos");
  };

  const cambiarEstado = (id, nuevoEstado) => {
    setTurnos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, estado: nuevoEstado } : t))
    );
  };

  const eliminarTurno = (id) => {
    setTurnos((prev) => prev.filter((t) => t.id !== id));
  };

  const turnosFiltrados =
    filtro === "todos" ? turnos : turnos.filter((t) => t.estado === filtro);
    
  const pendientes = turnos.filter((t) => t.estado === "pendiente").length;
  const confirmados = turnos.filter((t) => t.estado === "confirmado").length;
  const cancelados = turnos.filter((t) => t.estado === "cancelado").length;


   useEffect(() => {
  localStorage.setItem("turnos", JSON.stringify(turnos));
    }, [turnos]); 

  return (
    <div className="min-h-screen bg-gray-100 text-black p-6">
      <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
        Gestor de Turnos Médicos 
      </h1>

      <div className="flex justify-center gap-2 mb-6 flex-wrap">
        {[
          { key: "todos", label: "Todos" },
          { key: "pendiente", label: "Pendientes" },
          { key: "confirmado", label: "Confirmados" },
          { key: "cancelado", label: "Cancelados" },
        ].map((f) => (
          <button
            key={f.key}
            onClick={() => setFiltro(f.key)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition ${
              filtro === f.key
                ? "bg-blue-500 text-white"
                : "bg-white text-gray-700 hover:bg-gray-200"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="max-w-2xl mx-auto mb-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
  <div className="bg-white rounded-lg shadow-sm p-4">
    <p className="text-sm text-gray-500">Pendientes</p>
    <p className="text-2xl font-bold">{pendientes}</p>
  </div>

  <div className="bg-white rounded-lg shadow-sm p-4">
    <p className="text-sm text-gray-500">Confirmados</p>
    <p className="text-2xl font-bold">{confirmados}</p>
  </div>

  <div className="bg-white rounded-lg shadow-sm p-4">
    <p className="text-sm text-gray-500">Cancelados</p>
    <p className="text-2xl font-bold">{cancelados}</p>
  </div>
</div>


      <TurnoForm agregarTurno={agregarTurno} />

      <TurnoList
        turnos={turnosFiltrados}
        cambiarEstado={cambiarEstado}
        eliminarTurno={eliminarTurno}
      />
    </div>
  );
}

export default App;
