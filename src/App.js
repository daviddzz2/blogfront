import { useState } from 'react';
import FormularioPublicacion from './components/FormularioPublicacion';
import ListaPublicaciones from './components/ListaPublicaciones';
import { crearPublicacion, actualizarPublicacion } from './services/api';
import './App.css';

function App() {
  const [publicacionEditada, setPublicacionEditada] = useState(null);
  const [publicacionEliminada, setPublicacionEliminada] = useState(null);

  const manejarPublicar = async (datos) => {
    try {
      if (publicacionEditada) {
        // Actualizar
        await actualizarPublicacion(publicacionEditada.id, datos);
        setPublicacionEditada(null);
      } else {
        // Crear
        await crearPublicacion(datos);
      }
      // Trigger para recargar la lista
      setPublicacionEliminada(new Date());
    } catch (error) {
      throw error;
    }
  };

  const manejarSeleccionarEditar = (publicacion) => {
    setPublicacionEditada(publicacion);
    // Scroll al formulario
    document.querySelector('.formulario-publicacion')?.scrollIntoView({
      behavior: 'smooth'
    });
  };

  return (
      <div className="app">
        <header className="header">
          <h1>📚 Mi Blog con React + Spring Boot</h1>
          <p>CRUD completo con conexión al backend</p>
        </header>

        <main className="contenedor">
          <FormularioPublicacion
              onPublicar={manejarPublicar}
              publicacionEditada={publicacionEditada}
              onLimpiar={() => setPublicacionEditada(null)}
          />

          <ListaPublicaciones
              publicacionEliminada={publicacionEliminada}
              onSeleccionarEditar={manejarSeleccionarEditar}
          />
        </main>

        <footer className="footer">
          <p>© 2026 Blog App | React + Spring Boot</p>
        </footer>
      </div>
  );
}

export default App;