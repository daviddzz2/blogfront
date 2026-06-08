import { useState, useEffect } from 'react';
import '../styles/Formulario.css';

function FormularioPublicacion({ onPublicar, publicacionEditada, onLimpiar }) {
    const [titulo, setTitulo] = useState('');
    const [contenido, setContenido] = useState('');
    const [autor, setAutor] = useState('Admin');
    const [cargando, setCargando] = useState(false);

    // Si hay una publicación para editar, rellenar el formulario
    useEffect(() => {
        if (publicacionEditada) {
            setTitulo(publicacionEditada.titulo);
            setContenido(publicacionEditada.contenido);
            setAutor(publicacionEditada.autor);
        } else {
            limpiarFormulario();
        }
    }, [publicacionEditada]);

    const limpiarFormulario = () => {
        setTitulo('');
        setContenido('');
        setAutor('Admin');
    };

    const manejarSubmit = async (e) => {
        e.preventDefault();

        if (!titulo.trim() || !contenido.trim()) {
            alert('Por favor, completa todos los campos');
            return;
        }

        setCargando(true);
        try {
            await onPublicar({
                titulo: titulo.trim(),
                contenido: contenido.trim(),
                autor: autor.trim(),
            });
            limpiarFormulario();
            if (onLimpiar) onLimpiar();
        } catch (error) {
            alert('Error: ' + error.message);
        } finally {
            setCargando(false);
        }
    };

    return (
        <form onSubmit={manejarSubmit} className="formulario-publicacion">
            <h2>{publicacionEditada ? '✏️ Editar Publicación' : '➕ Nueva Publicación'}</h2>

            <div className="form-grupo">
                <label htmlFor="titulo">Título *</label>
                <input
                    id="titulo"
                    type="text"
                    value={titulo}
                    onChange={(e) => setTitulo(e.target.value)}
                    placeholder="Escribe un título interesante..."
                    disabled={cargando}
                    required
                />
            </div>

            <div className="form-grupo">
                <label htmlFor="contenido">Contenido *</label>
                <textarea
                    id="contenido"
                    value={contenido}
                    onChange={(e) => setContenido(e.target.value)}
                    placeholder="Escribe el contenido aquí..."
                    rows="6"
                    disabled={cargando}
                    required
                />
            </div>

            <div className="form-grupo">
                <label htmlFor="autor">Autor</label>
                <input
                    id="autor"
                    type="text"
                    value={autor}
                    onChange={(e) => setAutor(e.target.value)}
                    placeholder="Tu nombre"
                    disabled={cargando}
                />
            </div>

            <div className="form-botones">
                <button
                    type="submit"
                    disabled={cargando}
                    className="boton boton-primario"
                >
                    {cargando ? '⏳ Guardando...' : publicacionEditada ? '💾 Actualizar' : '📤 Publicar'}
                </button>

                {publicacionEditada && (
                    <button
                        type="button"
                        onClick={() => {
                            limpiarFormulario();
                            if (onLimpiar) onLimpiar();
                        }}
                        disabled={cargando}
                        className="boton boton-secundario"
                    >
                        ❌ Cancelar
                    </button>
                )}
            </div>
        </form>
    );
}

export default FormularioPublicacion;