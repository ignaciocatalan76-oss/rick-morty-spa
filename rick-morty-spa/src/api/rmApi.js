const BASE_URL = 'https://rickandmortyapi.com/api';
export const fetchCharacters = async (name = '', status = '') => {
  try {
    // Construcción de la URL con parámetros de búsqueda
    let url = `${BASE_URL}/character/?name=${encodeURIComponent(name)}`;
    if (status) {
      url += `&status=${encodeURIComponent(status)}`;
    }
    const response = await fetch(url);
    // Manejo de error 404
    if (response.status === 404) {
      return { results: [], error: 'No se encontraron personajes con esos filtros.' };
    }
    if (!response.ok) {
      throw new Error(`Error en la petición: ${response.status} ${response.statusText}`);
    }
    const data = await response.json();
    return { results: data.results, error: null };
  } catch (error) {
    console.error("Error en fetchCharacters:", error);
    return { results: [], error: 'Hubo un problema al conectar con el servidor. Inténtalo más tarde.' };
  }
};