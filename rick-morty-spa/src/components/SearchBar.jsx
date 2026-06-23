import React from 'react';
export const SearchBar = ({ searchTerm, setSearchTerm, statusFilter, setStatusFilter }) => {
  return (
    <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
      <input
        type="text"
        placeholder="Buscar personaje por nombre..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ padding: '10px', flex: '1', minWidth: '200px', borderRadius: '5px', border: '1px solid #ccc' }}
      />      
      <select
        value={statusFilter}
        onChange={(e) => setStatusFilter(e.target.value)}
        style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
      >
        <option value="">Todos los estados</option>
        <option value="alive">Vivo (Alive)</option>
        <option value="dead">Muerto (Dead)</option>
        <option value="unknown">Desconocido (Unknown)</option>
      </select>
    </div>
  );
};