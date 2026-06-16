import "../css/ListaDeTareas.css";
import { useState } from "react";
import Tarea from "./Tarea";
import TareaFormulario from "./TareaFormulario";

function ListaDeTareas() {
  const [tareas, setTareas] = useState([]);

  const eliminarTarea = (id) => {
    const txTareas = tareas.filter((tx) => tx.id !== id);
    setTareas(txTareas);
  };

  const agregarTarea = (tx) => {
    if (tx.texto.trim()) {
      tx.texto = tx.texto.trim();
      const txActualizadas = [tx, ...tareas];
      setTareas(txActualizadas);
    }
  };

  const completarTarea = (idx) => {
    const tActualizadas = tareas.map((tx) => {
      if (tx.id === idx) {
        tx.completada = !tx.completada;
      }
      return tx;
    });
    setTareas(tActualizadas);
  };

  return (
    <>
      <TareaFormulario onSubmit={agregarTarea} />
      <div className="tareas-lista-contenedor">
        {tareas.map((mx) => (
          <Tarea
            key={mx.id}
            id={mx.id}
            texto={mx.texto}
            completada={mx.completada}
            completarTarea={completarTarea}
            eliminarTarea={eliminarTarea}
          />
        ))}
      </div>
    </>
  );
}

export default ListaDeTareas;
