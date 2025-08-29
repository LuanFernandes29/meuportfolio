import React from 'react';
import { Link } from 'react-router-dom';
import styles from './NotFound.module.css';

function NotFound() {
  return (
    <section className={styles.container}>
      <h2>Oops! Página não encontrada</h2>
      <p>A página que você está procurando não existe ou foi movida.</p>
      <Link to="/" className={styles.botaoVoltar}>
        Voltar para a página inicial
      </Link>
    </section>
  );
}

export default NotFound;