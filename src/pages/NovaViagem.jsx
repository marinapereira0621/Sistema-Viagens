
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import CampoTexto from '../component/CampoTexto'
import Botao from '../component/Botao'
import './NovaViagem.css'

function NovaViagem() {
    const navegar = useNavigate()

    const [viagem, setViagem] = useState('')
    const [descricao, setDescricao] = useState('')
    const [destino, setDestino] = useState('')
    const [veiculo, setVeiculo] = useState('')
    const [motorista, setMotorista] = useState('')
    const [mensagem, setMensagem] = useState('')
    const [salvando, setSalvando] = useState(false)

    async function cadastrarViagem(e) {
        e.preventDefault()
        setMensagem('')

        if (
            !viagem.trim() ||
            !descricao.trim() ||
            !destino.trim() ||
            !veiculo.trim() ||
            !motorista.trim()
        ) {
            setMensagem('Preencha todos os campos obrigatórios!')
            return
        }

        setSalvando(true)

        const { error } = await supabase
            .from('viagens')
            .insert([
                {
                    viagem: viagem.trim(),
                    descricao: descricao.trim(),
                    destino: destino.trim(),
                    veiculo: veiculo.trim(),
                    motorista: motorista.trim()
                }
            ])

        setSalvando(false)

        if (error) {
            setMensagem('Erro ao cadastrar: ' + error.message)
        } else {
            alert('Viagem cadastrada com sucesso!')
            navegar('/viagens')
        }
    }

    return (
        <div className="pagina-nova-viagem">
            <h1>Nova viagem</h1>
            <p>Preencha as informações para cadastrar uma viagem.</p>

            <form className="form-viagem" onSubmit={cadastrarViagem}>
                <CampoTexto
                    label="Nome da viagem *"
                    value={viagem}
                    onChange={e => setViagem(e.target.value)}
                    placeholder="Ex: Excursão para o Rio"
                />

                <div className="campo-texto">
                    <label>Descrição *</label>
                    <textarea
                        value={descricao}
                        onChange={e => setDescricao(e.target.value)}
                        placeholder="Descreva a viagem"
                    />
                </div>

                <CampoTexto
                    label="Destino *"
                    value={destino}
                    onChange={e => setDestino(e.target.value)}
                    placeholder="Ex: Rio de Janeiro"
                />

                <CampoTexto
                    label="Veículo *"
                    value={veiculo}
                    onChange={e => setVeiculo(e.target.value)}
                    placeholder="Ex: Ônibus"
                />

                <CampoTexto
                    label="Motorista *"
                    value={motorista}
                    onChange={e => setMotorista(e.target.value)}
                    placeholder="Nome do motorista"
                />

                {mensagem && <p className="mensagem-form">{mensagem}</p>}

                <div className="botoes-form">
                    <Botao tipo="submit" >
                        {salvando ? 'Salvando...' : 'Cadastrar viagem'}
                    </Botao>

                    <Botao
                        cor="cinza"
                        onClick={() => navegar('/viagens')}
                    >
                        Voltar
                    </Botao>
                </div>
            </form>
        </div>
    )
}

export default NovaViagem
