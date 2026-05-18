import React from 'react';
import Header from './componentes/Header';
import Sidebar from './componentes/Sidebar';
import KanbanBoard from './componentes/KanbanBoard';
import Footer from './componentes/Footer';

function App() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      {}
      <Header />

      {}
      <div style={{ display: 'flex', flex: 1 }}>
        {}
        <Sidebar />
        
        {}
        <KanbanBoard />
      </div>

      {}
      <Footer />
    </div>
  );
}

export default App;