
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import MenuLateral from './MenuLateral'
import Botao from './Botao'
import './PaginaLayout.css'

function PaginaLayout({ children }) {
    const navegar = useNavigate()

    async function sair() {
        const { error } = await supabase.auth.signOut()

        if (error) {
            alert('Erro ao sair: ' + error.message)
            return
        }

        navegar('/')
    }

    return (
        <div className="layout">
            <MenuLateral />

            <main className="conteudo">
                <header className="topo">
                    <h2>Sistema de Gestão de Viagens</h2>
                    <Botao cor="vermelho" onClick={sair}>
                        Sair
                    </Botao>
                </header>

                <section className="conteudo-pagina">
                    {children}
                </section>
            </main>
        </div>
    )
}

export default PaginaLayout
