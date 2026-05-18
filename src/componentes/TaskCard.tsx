import React from 'react';

export default function TaskCard() {
  return (
    <div style={{ background: 'white', padding: '1rem', borderRadius: '4px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', marginBottom: '0.5rem' }}>
      <h4>Criar estrutura do React</h4>
      <p style={{ fontSize: '0.8rem', color: '#666' }}>Prazo: Amanhã</p>
      <span style={{ background: '#eedd82', padding: '2px 6px', borderRadius: '4px', fontSize: '0.7rem' }}>Alta</span>
    </div>
  );
}
