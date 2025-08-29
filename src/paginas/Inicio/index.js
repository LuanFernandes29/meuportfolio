import { useNavigate } from 'react-router-dom';
import BotaoPadrao from '../../componentes/BotaoPadrao';
import styles from './Inicio.module.css';
function Inicio() {
    const navegar = useNavigate();
    return (
        <div className={styles.inicio}>
            <h1>Bem-vindo ao meu Portfólio 👋
            </h1>
            <p>Aqui você encontrará informações sobre mim, minhas habilidades em desenvolvimento e alguns dos projetos que já desenvolvi.</p>
            <div 
                    className={styles.botaoContainer}
                    onClick={() => navegar('/sobremim')} // Alterado para navegar para o caminho /sobremim
                >
                    <BotaoPadrao tamanho='lg'>Conheça mais sobre mim</BotaoPadrao>
                </div>
        </div>
    );
}
export default Inicio;