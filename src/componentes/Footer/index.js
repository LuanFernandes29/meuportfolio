import React from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import styles from './Footer.module.css';

function Footer() {
  return (
    <footer className={styles.footer}>
      <p className={styles.copyright}>© 2025 Luan Fernandes. Todos os direitos reservados.</p>
      <div className={styles.socialLinks}>
        <a 
          href="https://github.com/LuanFernandes29" 
          target="_blank" 
          rel="noopener noreferrer"
        >
          <FaGithub className={styles.icon} />
        </a>
        
      </div>
    </footer>
  );
}

export default Footer;