import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store';
import { AppRouter } from './router';
import './styles/global.css';
import './styles/variables.css';
import styles from './App.module.css';

const App = () => {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <div className={styles.app}>
          <div className={styles.container}>
            <header className={styles.header}>
              <h1 className={styles.title}>Система управления заявками</h1>
              <p className={styles.subtitle}>Создавайте, редактируйте и управляйте заявками</p>
            </header>
            <main className={styles.main}>
              <AppRouter />
            </main>
          </div>
        </div>
      </BrowserRouter>
    </Provider>
  );
};

export default App;
