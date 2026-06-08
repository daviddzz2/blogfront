const API_URL= 'http://localhost:8080/api/publicaciones'

// ============ OBTENER TODAS ============
export const obtenerPublicaciones = async () => {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error(`Error ${response.status}: ${response.statusText}`);
        }
        const datos = await response.json();
        console.log('✅ Publicaciones obtenidas:', datos);
        return datos;
    } catch (error) {
        console.error('❌ Error al obtener publicaciones:', error);
        throw error;
    }
};

// ============ OBTENER UNA ============
export const obtenerPublicacionPorId = async (id) => {
    try {
        const response = await fetch(`${API_URL}/${id}`);
        if (!response.ok) {
            throw new Error(`Publicación ${id} no encontrada`);
        }
        return await response.json();
    } catch (error) {
        console.error('❌ Error al obtener publicación:', error);
        throw error;
    }
};

// ============ CREAR ============
export const crearPublicacion = async (publicacion) => {
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(publicacion),
        });

        if (!response.ok) {
            throw new Error(`Error ${response.status}: No se pudo crear`);
        }

        const nuevaPublicacion = await response.json();
        console.log('✅ Publicación creada:', nuevaPublicacion);
        return nuevaPublicacion;
    } catch (error) {
        console.error('❌ Error al crear publicación:', error);
        throw error;
    }
};

// ============ ACTUALIZAR ============
export const actualizarPublicacion = async (id, publicacion) => {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(publicacion),
        });

        if (!response.ok) {
            throw new Error(`Error ${response.status}: No se pudo actualizar`);
        }

        const actualizada = await response.json();
        console.log('✅ Publicación actualizada:', actualizada);
        return actualizada;
    } catch (error) {
        console.error('❌ Error al actualizar publicación:', error);
        throw error;
    }
};

// ============ ELIMINAR ============
export const eliminarPublicacion = async (id) => {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE',
        });

        if (!response.ok) {
            throw new Error(`Error ${response.status}: No se pudo eliminar`);
        }

        console.log('✅ Publicación eliminada:', id);
    } catch (error) {
        console.error('❌ Error al eliminar publicación:', error);
        throw error;
    }
};