import React, { useState, useEffect } from 'react';
export const CharacterForm = ({ onSave, currentCharacter, setCurrentCharacter }) => {
  const [name, setName] = useState('');
  const [status, setStatus] = useState('Alive');
  const [species, setSpecies] = useState('');
  //Rellenar el formulario si estamos editando
  useEffect(() => {
    if (currentCharacter) {
      setName(currentCharacter.name);
      setStatus(currentCharacter.status);
      setSpecies(currentCharacter.species || '');
    } else {
      setName('');
      setStatus('Alive');
      setSpecies('');
    }
  }, [currentCharacter]);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Validación estricta y manejo de errores
    if (!name.trim() || !species.trim()) {
      alert('Por favor, rellene todos los campos requeridos de forma válida.');
      return;
    }
    const characterData = {
      id: currentCharacter ? currentCharacter.id : Date.now(),
      name: name.trim(),
      status,
      species: species.trim(),
      image: currentCharacter?.image || ''
    };
    onSave(characterData);
        // Resetear formulario
    setName('');
    setSpecies('');
    setCurrentCharacter(null);
  };
  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '3px', padding: '15px', border: '1px solid #bbb', borderRadius: '8px', maxWidth: '400px' }}>
      <h4>{currentCharacter ? 'Editar Personaje Propio' : 'Añadir Personaje Personalizado (CRUD)'}</h4>
      <div style={{ marginBottom: '10px' }}>
        <label style={{ display: 'block' }}>Nombre:</label>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} required style={{ width: '95%', padding: '5px' }} />
      </div>
      <div style={{ marginBottom: '10px' }}>
        <label style={{ display: 'block' }}>Especie:</label>
        <input type="text" value={species} onChange={(e) => setSpecies(e.target.value)} required style={{ width: '95%', padding: '5px' }} />
      </div>
      <div style={{ marginBottom: '10px' }}>
        <label style={{ display: 'block' }}>Estado:</label>
        <select value={status} onChange={(e) => setStatus(e.target.value)} style={{ width: '100%', padding: '5px' }}>
          <option value="Alive">Vivo (Alive)</option>
          <option value="Dead">Muerto (Dead)</option>
          <option value="unknown">Desconocido (Unknown)</option>
        </select>
      </div>
      <button type="submit" style={{ padding: '8px 12px', backgroundColor: '#28a745', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
        {currentCharacter ? 'Actualizar' : 'Guardar'}
      </button>
      {currentCharacter && (
        <button type="button" onClick={() => setCurrentCharacter(null)} style={{ marginLeft: '10px', padding: '8px 12px', backgroundColor: '#6c757d', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Cancelar
        </button>
      )}
    </form>
  );
};