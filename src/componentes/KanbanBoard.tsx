import React from 'react';
import TaskCard from './TaskCard';

export default function KanbanBoard() {
  return (
    <section style={{ padding: '1rem', flex: 1 }}>
      <h2>Quadro de Atividades</h2>
      <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
        
        {}
        <div style={{ background: '#ebecf0', padding: '1rem', borderRadius: '4px', width: '250px' }}>
          <h3>A Fazer</h3>
          <TaskCard />
        </div>

        {}
        <div style={{ background: '#ebecf0', padding: '1rem', borderRadius: '4px', width: '250px' }}>
          <h3>Em Progresso</h3>
          <TaskCard />
        </div>

      </div>
    </section>
  );
}
