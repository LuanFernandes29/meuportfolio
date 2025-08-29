import { Link } from 'react-router-dom';
import styles from './Card.module.css'
import { FaHtml5, FaCss3Alt, FaReact, FaJs, FaArrowRight } from "react-icons/fa";
import { TbBrandCSharp } from "react-icons/tb";


function Card({ titulo, url, linguagem }) { // <--- Receba a propriedade 'linguagem'
    return (
        <section className={styles.card}>
            <h3>{titulo}</h3>
            <p>Acesse meu projeto no github</p>
            <div className={styles.card_footer}>
                <div className={styles.card_icones}>
                    {linguagem === 'HTML' && <FaHtml5 />}
                    {linguagem === 'CSS' && <FaCss3Alt />}
                    {linguagem === 'JavaScript' && <FaJs />}
                    {linguagem === 'C#' && <TbBrandCSharp />
                    }
                    {titulo.toLowerCase().includes('react') && <FaReact />}
                </div>
                <Link to={url} className={styles.card_botao}>
                    <FaArrowRight />
                </Link>
            </div>
        </section>
    );
}
export default Card;