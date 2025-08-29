// src/componentes/PaginaPadrao/index.jsx

import { Outlet } from 'react-router-dom';
import Menu from '../Menu';
import styles from './PaginaPadrao.module.css'; // Use o styles

import Footer from 'componentes/Footer';

function PaginaPadrao() {
    return (
        <div className={styles.PaginaPadrao}>
            <Menu />
                <Outlet/>
            <Footer/>
        </div>
    );
}

export default PaginaPadrao;