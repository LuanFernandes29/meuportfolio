import styles from './Projetos.module.css'
import Card from "../../componentes/Card"
import { useEffect, useState } from 'react'

function Projetos() {
    const [repositorio, setRepositorio] = useState([])

    useEffect(() => {
        const buscaRepositorio = async () => {
            const resposta = (await fetch('https://api.github.com/users/LuanFernandes29/repos'))
            const dados = await resposta.json();
            setRepositorio(dados)
        }

        buscaRepositorio()

    }, [])
    console.log(repositorio)

    return (
        <section className={styles.projeto}>
            <h1>Projetos</h1>
            {
                repositorio.length > 0 ? (
                    <section className={styles.lista}>
                        {
                            repositorio.map((repos) => (
                                <Card
                                    key={repos.id}
                                    titulo={repos.name}
                                    descricao={repos.description}
                                    url={repos.html_url}
                                    linguagem={repos.language} // <--- Adicione a nova propriedade aqui
                                />
                            ))
                        }
                    </section>
                ) : (
                    <div className={styles.container}><span className={styles.loader}></span></div>

                )
            }
        </section>

    )
}
export default Projetos