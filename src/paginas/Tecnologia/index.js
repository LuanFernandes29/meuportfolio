import React from 'react';
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaDatabase } from 'react-icons/fa';
import styles from './Tecnologia.module.css';
import { TbBrandCSharp } from "react-icons/tb";


function Tecnologia() {
    return (
        <section className={styles.tecnologias}>
            <h2>Tecnologias que domino</h2>
            <div className={styles.listaDeCards}>
                {/* Card para HTML */}
                <div className={styles.card}>
                    <div className={styles.icone}>
                        <FaHtml5 />
                    </div>
                    <h3>HTML</h3>
                    <p>Linguagem de marcação para estruturar o conteúdo de páginas web.</p>
                </div>

                {/* Card para CSS */}
                <div className={styles.card}>
                    <div className={styles.icone}>
                        <FaCss3Alt />
                    </div>
                    <h3>CSS</h3>
                    <p>Linguagem de estilo para design, layout e aparência de páginas.</p>
                </div>

                {/* Card para JavaScript */}
                <div className={styles.card}>
                    <div className={styles.icone}>
                        <FaJs />
                    </div>
                    <h3>JavaScript</h3>
                    <p>Linguagem de programação para interatividade e lógica em websites.</p>
                </div>

                {/* Card para React */}
                <div className={styles.card}>
                    <div className={styles.icone}>
                        <FaReact />
                    </div>
                    <h3>React</h3>
                    <p>Biblioteca JavaScript para construir interfaces de usuário.</p>
                </div>

                {/* Card para C# */}
                <div className={styles.card}>
                    <div className={styles.icone}>
                        <TbBrandCSharp />
                    </div>
                    <h3>C#</h3>
                    <p>Linguagem versátil para desenvolvimento de back-end e jogos.</p>
                </div>

                {/* Card para SQL */}
                <div className={styles.card}>
                    <div className={styles.icone}>
                        <FaDatabase />
                    </div>
                    <h3>SQL</h3>
                    <p>Linguagem de consulta para gerenciar e manipular bancos de dados relacionais.</p>
                </div>
            </div>
        </section>
    );
}

export default Tecnologia;