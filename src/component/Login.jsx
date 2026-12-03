
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import CampoTexto from './CampoTexto'
import Botao from './Botao'
import './Login.css'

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
                setMensagem('Erro no login: ' + error.message)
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
            <form className="login-card" onSubmit={entrar}>
                <h1>Rota Livre</h1>
                <p>Sistema de Gestão de Viagens</p>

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
                    <p className="mensagem-erro">{mensagem}</p>
                )}

                <Botao tipo="submit" disabled={carregando}>
                    {carregando ? 'Entrando...' : 'Entrar'}
                </Botao>
            </form>
        </div>
    )
}

export default Login
