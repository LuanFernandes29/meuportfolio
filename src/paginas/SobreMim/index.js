// src/paginas/SobreMim/index.js

import styles from './SobreMim.module.css';
import minhaFoto from '../../assets/minha_foto.png';

function SobreMim() {
    return (
        <div className={styles.conteudo}>
            <h1>Sobre mim</h1>
            <div className={styles.conteudoFlex}>
                <img src={minhaFoto} alt="Uma foto de Luan Fernandes" className={styles.foto} />
                <p>
                    Olá! Meu nome é Luan Fernandes, e sou apaixonado por transformar ideias em realidade através do código. Minha jornada no mundo do desenvolvimento me equipou com um conjunto sólido de habilidades, incluindo React, JavaScript, HTML e CSS, permitindo-me criar interfaces web modernas e responsivas.
                </p>
                <p>
                    Além disso, possuo experiência com C# para desenvolvimento back-end e um conhecimento prático de ferramentas de design como Figma e Canva.
                </p>
                <p>
                    Estou sempre buscando aprender e evoluir, e acredito que a combinação de um olhar atento para o design e a expertise técnica é a chave para construir projetos incríveis. Fique à vontade para explorar meu portfólio e conhecer mais sobre meu trabalho!
                </p>
            </div>
        </div>
    );
}

export default SobreMim;