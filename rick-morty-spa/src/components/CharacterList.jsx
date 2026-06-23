import React from 'react';
import { CharacterCard } from './CharacterCard';
export const CharacterList = ({ characters, title, isLocal, onDelete, onEdit }) => {
  return (
    <div>
      <h2 style={{ borderBottom: '2px solid #333', paddingBottom: '5px' }}>{title}</h2>
      {characters.length === 0 ? (
        <p>No hay personajes para mostrar aquí.</p>
      ) : (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', marginTop: '15px' }}>
          {characters.map((char) => (
            <CharacterCard 
              key={char.id} 
              character={char} 
              isLocal={isLocal} 
              onDelete={onDelete} 
              onEdit={onEdit} 
            />
          ))}
        </div>
      )}
    </div>
  );
};