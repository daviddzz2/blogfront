import { useState, useEffect } from 'react';
import { obtenerPublicaciones, eliminarPublicacion } from '../services/api';
import '../styles/Lista.css';

function ListaPublicaciones({ publicacionEliminada, onSeleccionarEditar }) {
    const [publicaciones, setPublicaciones] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    // Cargar publicaciones cuando se monta el componente
    useEffect(() => {
        cargarPublicaciones();
    }, [publicacionEliminada]); // Recarga si se elimina algo

    const cargarPublicaciones = async () => {
        try {
            setCargando(true);
            setError(null);
            const datos = await obtenerPublicaciones();
            setPublicaciones(datos);
        } catch (err) {
            setError('No se pudieron cargar las publicaciones: ' + err.message);
            console.error(err);
        } finally {
            setCargando(false);
        }
    };

    const manejarEliminar = async (id, titulo) => {
        if (window.confirm(`¿Eliminar "${titulo}"?`)) {
            try {
                await eliminarPublicacion(id);
                setPublicaciones(publicaciones.filter(p => p.id !== id));
            } catch (err) {
                alert('Error al eliminar: ' + err.message);
            }
        }
    };

    if (cargando) {
        return <div className="lista-publicaciones"><p>⏳ Cargando...</p></div>;
    }

    if (error) {
        return (
            <div className="lista-publicaciones">
                <p className="error">❌ {error}</p>
                <button onClick={cargarPublicaciones} className="boton boton-primario">
                    🔄 Reintentar
                </button>
            </div>
        );
    }

    return (
        <div className="lista-publicaciones">
            <h2>📰 Publicaciones ({publicaciones.length})</h2>

            {publicaciones.length === 0 ? (
                <p className="sin-publicaciones">No hay publicaciones. ¡Crea la primera!</p>
            ) : (
                <div className="publicaciones-grid">
                    {publicaciones.map((pub) => (
                        <div key={pub.id} className="tarjeta-publicacion">
                            <div className="tarjeta-contenido">
                                <h3>{pub.titulo}</h3>
                                <p className="contenido">{pub.contenido.substring(0, 150)}...</p>
                                <div className="metadatos">
                                    <span>📝 {pub.autor}</span>
                                    <span>📅 {new Date(pub.fechaCreacion).toLocaleDateString()}</span>
                                </div>
                            </div>

                            <div className="tarjeta-acciones">
                                <button
                                    onClick={() => onSeleccionarEditar(pub)}
                                    className="boton boton-editar"
                                    title="Editar"
                                >
                                    ✏️ Editar
                                </button>
                                <button
                                    onClick={() => manejarEliminar(pub.id, pub.titulo)}
                                    className="boton boton-eliminar"
                                    title="Eliminar"
                                >
                                    🗑️ Eliminar
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default ListaPublicaciones;