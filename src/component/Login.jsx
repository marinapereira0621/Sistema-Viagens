
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import CampoTexto from './CampoTexto'
import Botao from './Botao'
import './Login.css'
import imagemLogin from '../imagens/sua-imagem.jpg'

function Login() {
    const navegar = useNavigate()

    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')
    const [mensagem, setMensagem] = useState('')
    const [carregando, setCarregando] = useState(false)

    async function entrar(e) {
        e.preventDefault()
        setMensagem('')

        if (!email.trim() || !senha) {
            setMensagem('Preencha todos os campos!')
            return
        }

        setCarregando(true)

        try {
            const { error } = await supabase.auth.signInWithPassword({
                email: email.trim(),
                password: senha
            })

            if (error) {
                setMensagem('E-mail ou senha incorretos!')
                return
            }

            navegar('/viagens')

        } catch (error) {
            setMensagem('Erro inesperado ao fazer login.')
            console.error(error)
        } finally {
            setCarregando(false)
        }
    }

    return (
        <div className="login-container">

            <div className="login-decoracao">
                <img
                    src={imagemLogin}
                    alt="Imagem de viagens"
                    className="login-imagem"
                />

                <div className="login-overlay"></div>

                <div className="login-conteudo">
                    <div className="login-logo">
                        ✈
                    </div>

                    <span className="login-etiqueta">
                        AGÊNCIA DE VIAGENS
                    </span>

                    <h1>Rota Livre</h1>

                    <h2>
                        Sua próxima aventura começa aqui.
                    </h2>

                    <p>
                        Organize viagens, gerencie destinos
                        e tenha tudo sob controle em um só lugar.
                    </p>

                    <div className="login-detalhes">
                        ✦ Liberdade para explorar novos destinos.
                    </div>
                </div>
            </div>

            <div className="login-lado-formulario">
                <form className="login-card" onSubmit={entrar}>

                    <div className="login-icone">
                        ✈
                    </div>

                    <span className="login-bemvindo">
                        BEM-VINDO(A)
                    </span>

                    <h2>Acesse sua conta</h2>

                    <p>
                        Entre com seus dados para acessar o sistema.
                    </p>

                    <CampoTexto
                        label="E-mail"
                        tipo="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="Digite seu e-mail"
                    />

                    <CampoTexto
                        label="Senha"
                        tipo="password"
                        value={senha}
                        onChange={e => setSenha(e.target.value)}
                        placeholder="Digite sua senha"
                    />

                    {mensagem && (
                        <p className="mensagem-erro">
                            {mensagem}
                        </p>
                    )}

                    <Botao tipo="submit" disabled={carregando}>
                        {carregando ? 'Entrando...' : 'Entrar no sistema'}
                    </Botao>

                    <span className="login-rodape">
                        Rota Livre • Sistema de Gestão de Viagens
                    </span>

                </form>
            </div>

        </div>
    )
}

export default Login
