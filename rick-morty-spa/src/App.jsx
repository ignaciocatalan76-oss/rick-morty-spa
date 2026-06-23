import React, { useState, useEffect } from 'react';
import { fetchCharacters } from './api/rmApi';
import { useLocalStorage } from './hooks/useLocalStorage';
import { SearchBar } from './components/SearchBar';
import { CharacterList } from './components/CharacterList';
import { CharacterForm } from './components/CharacterForm';
export default function App() {
  // --- Estados de la API ---
  const [apiCharacters, setApiCharacters] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [apiError, setApiError] = useState(null);
  // --- Estados de CRUD Local ---
  const [localCharacters, setLocalCharacters] = useLocalStorage('custom_characters', []);
  const [editingCharacter, setEditingCharacter] = useState(null);
  // --- Efecto Optimizado para la Búsqueda en API (Recomendado por IA) ---
  useEffect(() => {
    const delayDebounceFn = setTimeout(async () => {
      setApiError(null);
      const { results, error } = await fetchCharacters(searchTerm, statusFilter);
      if (error) {
        setApiError(error);
        setApiCharacters([]);
      } else {
        setApiCharacters(results);
      }
    }, 400); 
    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm, statusFilter]);
  //Funciones del CRUD
  const handleSaveCharacter = (characterData) => {
    if (editingCharacter) {
      // Operación: ACTUALIZAR
      setLocalCharacters(prev => prev.map(c => c.id === characterData.id ? characterData : c));
    } else {
      // Operación: CREAR
      setLocalCharacters(prev => [characterData, ...prev]);
    }
  };
  const handleDeleteCharacter = (id) => {
    // Operación: ELIMINAR
    if (window.confirm('¿Seguro que deseas eliminar este personaje de tus registros locales?')) {
      setLocalCharacters(prev => prev.filter(c => c.id !== id));
    }
  };
  const handleEditSelect = (character) => {
    setEditingCharacter(character);
  };
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      <header style={{ textAlign: 'center', marginBottom: '30px' }}>
        <h1>Tablero Interactivo - Rick & Morty SPA</h1>
        <p style={{ color: '#666' }}>Buscador conectado a la API oficial y panel CRUD en Almacenamiento Local.</p>
      </header>
      {/* Panel Superior: Formularios y Búsquedas */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', marginBottom: '40px' }}>
        <div>
          <h3>🔍 Buscar en la Dimensión (API)</h3>
          <SearchBar 
            searchTerm={searchTerm} 
            setSearchTerm={setSearchTerm} 
            statusFilter={statusFilter} 
            setStatusFilter={setStatusFilter} 
          />
        </div>
        <div>
          <h3>🛠️ Panel de Gestión Local</h3>
          <CharacterForm 
            onSave={handleSaveCharacter} 
            currentCharacter={editingCharacter} 
            setCurrentCharacter={setEditingCharacter} 
          />
        </div>
      </div>
      {/* Manejo visual de errores en el consumo de API */}
      {apiError && (
        <div style={{ padding: '10px', backgroundColor: '#f8d7da', color: '#721c24', borderRadius: '5px', marginBottom: '25px' }}>
          <strong>Aviso:</strong> {apiError}
        </div>
      )}

      {/* Listado de personajes creados de forma local (READ CRUD) */}
      <section style={{ marginBottom: '50px' }}>
        <CharacterList 
          characters={localCharacters} 
          title="Mis Personajes Creados (Local Storage)" 
          isLocal={true} 
          onDelete={handleDeleteCharacter} 
          onEdit={handleEditSelect} 
        />
      </section>
      {/* Listado de personajes traídos de la API*/}
      <section>
        <CharacterList 
          characters={apiCharacters} 
          title="Personajes Encontrados en la API" 
          isLocal={false} 
        />
      </section>
    </div>
  );
}