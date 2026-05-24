
import React from 'react';
import Header from './Header';
import Footer from './Footer';

function App() {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif' }}>
      <Header title="Привет, мир React!" />
      <main style={{ padding: '20px' }}>
        <p>Добро пожаловать на мою страницу! Это пример работы с компонентами React и пропсами.</p>
        <p>Здесь мы демонстрируем передачу данных между компонентами.</p>
      </main>
      <Footer copyrightText="© 2024 Моя компания" />
    </div>
  );
}

export default App;