import { useState } from "react";
import { medicosMock } from "../data/medicosMock";


function TurnoForm({ agregarTurno }) {
  const [paciente, setPaciente] = useState("");
  const [medico, setMedico] = useState("");
  const [fecha, setFecha] = useState("");
  const [hora, setHora] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!paciente || !medico || !fecha || !hora) return;

    const nuevoTurno = {
      id: Date.now(),
      paciente,
      medico,
      fecha,
      hora,
      estado: "pendiente"
    };

    agregarTurno(nuevoTurno);
    setPaciente(""); setMedico(""); setFecha(""); setHora("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-lg shadow-md max-w-2xl mx-auto mb-8 grid gap-4"
    >
      <h2 className="text-xl font-semibold text-gray-800">Crear nuevo turno</h2>

      <input
        type="text"
        placeholder="Paciente"
        value={paciente}
        onChange={(e) => setPaciente(e.target.value)}
        className="border border-gray-300 p-3 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      <select
  value={medico}
  onChange={(e) => setMedico(e.target.value)}
  className="border border-gray-300 p-3 rounded w-full bg-white focus:outline-none focus:ring-2 focus:ring-blue-400"
>
  <option value="">Seleccionar médico</option>

  {medicosMock.map((m) => (
    <option key={m} value={m}>
      {m}
    </option>
  ))}
</select>


      <input
        type="date"
        value={fecha}
        onChange={(e) => setFecha(e.target.value)}
        className="border border-gray-300 p-3 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      <input
        type="time"
        value={hora}
        onChange={(e) => setHora(e.target.value)}
        className="border border-gray-300 p-3 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      <button
        type="submit"
        className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors font-semibold"
      >
        Crear turno
      </button>
    </form>
  );
}

export default TurnoForm;
