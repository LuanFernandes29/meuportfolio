// No seu arquivo Menu.jsx

import styles from './Menu.module.css';
import MenuLink from '../MenuLink';

function Menu() {
    return (
        <header>
            <nav className={styles.navegacao}>
                <MenuLink to="/" >
                    <p className={styles.lg}>Meu portfolio</p>
                </MenuLink>

                <ul className={styles.navLinks}> 
                    <li>
                        <MenuLink to="/sobremim"><p className={styles.links}>Sobre Mim</p></MenuLink>
                    </li>
                    <li>
                        <MenuLink to="/tecnologias"><p className={styles.links}>Tecnologias</p></MenuLink>
                    </li>
                    <li>
                        <MenuLink to="/projetos"><p className={styles.links}>Projetos</p></MenuLink>
                    </li>
                </ul>
            </nav>
        </header>
    );
}

export default Menu;