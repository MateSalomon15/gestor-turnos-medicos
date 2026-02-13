import TurnoCard from "./TurnoCard";

function TurnoList({ turnos, cambiarEstado, eliminarTurno }) {
  if (turnos.length === 0) {
    return <p className="text-center text-gray-500">No hay turnos cargados</p>;
  }

  return (
    <div className="grid gap-6 max-w-2xl mx-auto">
      {turnos.map((turno) => (
        <TurnoCard
          key={turno.id}
          turno={turno}
          cambiarEstado={cambiarEstado}
          eliminarTurno={eliminarTurno}
        />
      ))}
    </div>
  );
}

export default TurnoList;
