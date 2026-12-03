
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { supabase } from '../supabase'
import Botao from '../component/Botao'
import './DetalhesViagem.css'

function DetalhesViagem() {
    const { id } = useParams()
    const navegar = useNavigate()

    const [viagem, setViagem] = useState(null)
    const [mensagem, setMensagem] = useState('')

    useEffect(() => {
        async function buscarDetalhes() {
            const { data, error } = await supabase
                .from('viagens')
                .select('*')
                .eq('id', id)
                .single()

            if (error) {
                setMensagem('Erro ao buscar detalhes: ' + error.message)
            } else {
                setViagem(data)
            }
        }

        buscarDetalhes()
    }, [id])

    if (mensagem) return <p>{mensagem}</p>
    if (!viagem) return <p>Carregando detalhes...</p>

    return (
        <div className="pagina-detalhes">
            <h1>Detalhes da viagem</h1>

            <div className="cartao-detalhes">
                <p><strong>ID:</strong> {viagem.id}</p>
                <p><strong>Viagem:</strong> {viagem.viagem}</p>
                <p><strong>Descrição:</strong> {viagem.descricao}</p>
                <p><strong>Destino:</strong> {viagem.destino}</p>
                <p><strong>Veículo:</strong> {viagem.veiculo}</p>
                <p><strong>Motorista:</strong> {viagem.motorista}</p>
                <p>
                    <strong>Criada em:</strong>{' '}
                    {new Date(viagem.created_at).toLocaleString('pt-BR')}
                </p>
            </div>

            <div className="botoes-form">
                <Botao onClick={() => navegar(`/EditarViagem/${viagem.id}`)}>
                    Editar viagem
                </Botao>

                <Botao cor="cinza" onClick={() => navegar('/viagens')}>
                    Voltar
                </Botao>
            </div>
        </div>
    )
}

export default DetalhesViagem
