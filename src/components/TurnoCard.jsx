function TurnoCard({ turno, cambiarEstado, eliminarTurno }) {
  const estadoColor = {
    pendiente: "bg-yellow-200 text-yellow-900",
    confirmado: "bg-green-200 text-green-900",
    cancelado: "bg-red-200 text-red-900",
  };
  
const acciones = {
  pendiente: {
    texto: "Confirmar",
    clases: "bg-green-500 hover:bg-green-600 text-white"
  },
  confirmado: {
    texto: "Cancelar",
    clases: "bg-red-500 hover:bg-red-600 text-white"
  },
  cancelado: {
    texto: "Reactivar",
    clases: "bg-yellow-400 hover:bg-yellow-500 text-black"
  }
};


  const handleEstado = () => {
    const siguiente = {
      pendiente: "confirmado",
      confirmado: "cancelado",
      cancelado: "pendiente",
    };
    cambiarEstado(turno.id, siguiente[turno.estado]);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md flex justify-between items-center">
      <div>
        <h2 className="font-semibold text-gray-800">{turno.paciente}</h2>
        <p className="text-gray-700">Médico: {turno.medico}</p>
        <p className="text-gray-700">
          Fecha: {turno.fecha} - {turno.hora}
        </p>
        <span
          className={`inline-block mt-2 px-3 py-1 text-sm rounded ${estadoColor[turno.estado]}`}
        >
          {turno.estado}
        </span>
      </div>

<div className="flex flex-col gap-2">
  <button
    onClick={handleEstado}
    className={`w-32 px-4 py-2 rounded font-medium text-center transition ${acciones[turno.estado].clases}`}
  >
    {acciones[turno.estado].texto}
  </button>

  <button
    onClick={() => {
      const ok = window.confirm(
        `¿Seguro que querés eliminar el turno de ${turno.paciente}?`
      );
      if (ok) eliminarTurno(turno.id);
    }}
    className="w-32 px-4 py-2 rounded font-medium text-center transition bg-gray-900 text-white hover:bg-gray-800"
  >
    Eliminar
  </button>
</div>

    </div>
  );
}

export default TurnoCard;


