import React from 'react';

export default function Sidebar() {
  return (
    <aside style={{ width: '200px', padding: '1rem', background: '#f0f2f5', height: '100vh' }}>
      <nav>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          <li style={{ padding: '0.5rem 0' }}>Meu Quadro</li>
          <li style={{ padding: '0.5rem 0' }}>Relatórios</li>
          <li style={{ padding: '0.5rem 0' }}>Configurações</li>
        </ul>
      </nav>
    </aside>
  );
}
