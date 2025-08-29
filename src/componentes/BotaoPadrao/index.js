import styles from './BotaoPadrao.module.css'

function BotaoPadrao({children, tamanho}) {
    return (
        <button className={`${styles.BotaoPadrao} ${styles[tamanho]}`}>
                {children}
                </button>
    );
}
export default BotaoPadrao;