
import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { supabase } from '../supabase'
import CampoTexto from '../component/CampoTexto'
import Botao from '../component/Botao'
import './EditarViagem.css'

function EditarViagem() {
    const { id } = useParams()
    const navegar = useNavigate()

    const [viagem, setViagem] = useState('')
    const [descricao, setDescricao] = useState('')
    const [destino, setDestino] = useState('')
    const [veiculo, setVeiculo] = useState('')
    const [motorista, setMotorista] = useState('')
    const [mensagem, setMensagem] = useState('')
    const [carregando, setCarregando] = useState(true)
    const [salvando, setSalvando] = useState(false)

    useEffect(() => {
        async function buscarViagem() {
            const { data, error } = await supabase
                .from('viagens')
                .select('*')
                .eq('id', id)
                .single()

            if (error) {
                setMensagem('Erro ao buscar viagem: ' + error.message)
            } else {
                setViagem(data.viagem)
                setDescricao(data.descricao)
                setDestino(data.destino)
                setVeiculo(data.veiculo)
                setMotorista(data.motorista)
            }

            setCarregando(false)
        }

        buscarViagem()
    }, [id])

    async function atualizarViagem(e) {
        e.preventDefault()
        setMensagem('')

        if (
            !viagem.trim() ||
            !descricao.trim() ||
            !destino.trim() ||
            !veiculo.trim() ||
            !motorista.trim()
        ) {
            setMensagem('Preencha todos os campos!')
            return
        }

        setSalvando(true)

        const { error } = await supabase
            .from('viagens')
            .update({
                viagem: viagem.trim(),
                descricao: descricao.trim(),
                destino: destino.trim(),
                veiculo: veiculo.trim(),
                motorista: motorista.trim()
            })
            .eq('id', id)

        setSalvando(false)

        if (error) {
            setMensagem('Erro ao atualizar: ' + error.message)
        } else {
            alert('Viagem atualizada com sucesso!')
            navegar('/viagens')
        }
    }

    if (carregando) return <p>Carregando...</p>

    return (
        <div className="pagina-editar-viagem">
            <h1>Editar viagem</h1>

            <form className="form-viagem" onSubmit={atualizarViagem}>
                <CampoTexto
                    label="Nome da viagem"
                    value={viagem}
                    onChange={e => setViagem(e.target.value)}
                />

                <div className="campo-texto">
                    <label>Descrição</label>
                    <textarea
                        value={descricao}
                        onChange={e => setDescricao(e.target.value)}
                    />
                </div>

                <CampoTexto
                    label="Destino"
                    value={destino}
                    onChange={e => setDestino(e.target.value)}
                />

                <CampoTexto
                    label="Veículo"
                    value={veiculo}
                    onChange={e => setVeiculo(e.target.value)}
                />

                <CampoTexto
                    label="Motorista"
                    value={motorista}
                    onChange={e => setMotorista(e.target.value)}
                />

                {mensagem && <p className="mensagem-form">{mensagem}</p>}

                <div className="botoes-form">
                    <Botao tipo="submit">
                        {salvando ? 'Salvando...' : 'Salvar alterações'}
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

export default EditarViagem
