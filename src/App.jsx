import React from 'react';
import './App.css';

const Card = ({ topText, bottomText }) => (
  <div className="card">
    <div className="card-top">
      {topText}
    </div>
    <div className="card-bottom">
      <h3>{bottomText}</h3>
    </div>
  </div>
);

function App() {
  return (
    <div className="app-container">
      <aside className="sidebar">
        <Card 
          topText="COMPONENTE TRES" 
          bottomText="TÍTULO" 
        />
      </aside>

      <main className="main-content">
        <header className="header-area">
          COMPONENTE UNO
        </header>

        <section className="cards-grid">
          <Card 
            topText="COMPONENTE DOS" 
            bottomText="TÍTULO" 
          />
          <Card 
            topText="COMPONENTE DOS" 
            bottomText="TÍTULO" 
          />
        </section>
      </main>
    </div>
  );
}

export default App;