import React from 'react';
export const CharacterCard = ({ character, isLocal = false, onDelete, onEdit }) => {
  const handleImageError = (e) => {
    e.target.style.display = 'none';
    const errorText = e.target.nextSibling;
    if (errorText) {
      errorText.style.display = 'block';
    }
  };
  return (
    <div style={{
      border: '1px solid #ddd',
      borderRadius: '8px',
      padding: '15px',
      width: '200px',
      textAlign: 'center',
      backgroundColor: '#f9f9f9',
      boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
      position: 'relative'
    }}>
      {/* Contenedor de la imagen */}
      <div style={{ width: '100%', height: '150px', backgroundColor: '#eee', borderRadius: '5px', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>    
        <img 
          src={character.image || 'https://via.placeholder.com/150'} 
          alt={character.name} 
          onError={handleImageError} // <-- ¡AQUÍ DETECTAMOS EL ERROR!
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        {/* Este texto está oculto por defecto (display: none) y solo aparecerá si la imagen falla */}
        <div style={{ 
          display: 'none', 
          color: '#dc3545', 
          fontWeight: 'bold', 
          fontSize: '0.85rem',
          padding: '10px'
        }}>
          ⚠️ ERROR, IMAGEN NO ENCONTRADA⚠️
        </div>
      </div>
      <h3 style={{ fontSize: '1.1rem', margin: '10px 0' }}>{character.name}</h3>
      <p style={{ margin: '5px 0' }}><strong>Estado:</strong> {character.status}</p>
      <p style={{ margin: '5px 0' }}><strong>Especie:</strong> {character.species || 'Humano'}</p>
      {isLocal && (
        <div style={{ marginTop: '10px', display: 'flex', justifyContent: 'space-between' }}>
          <button onClick={() => onEdit(character)} style={{ padding: '5px 10px', backgroundColor: '#ffc107', border: 'none', borderRadius: '3px', cursor: 'pointer' }}>Editar</button>
          <button onClick={() => onDelete(character.id)} style={{ padding: '5px 10px', backgroundColor: '#dc3545', color: '#fff', border: 'none', borderRadius: '3px', cursor: 'pointer' }}>Eliminar</button>
        </div>
      )}
    </div>
  );
};