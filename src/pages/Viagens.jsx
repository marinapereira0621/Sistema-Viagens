
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import Botao from '../component/Botao'
import './Viagens.css'

function Viagens() {
    const navegar = useNavigate()
    const [viagens, setViagens] = useState([])
    const [carregando, setCarregando] = useState(true)
    const [mensagem, setMensagem] = useState('')

    async function buscarViagens() {
        setCarregando(true)

        const { data, error } = await supabase
            .from('viagens')
            .select('*')
            .order('id', { ascending: false })

        if (error) {
            setMensagem('Erro ao carregar viagens: ' + error.message)
        } else {
            setViagens(data)
            setMensagem('')
        }

        setCarregando(false)
    }

    useEffect(() => {
        buscarViagens()
    }, [])

    async function excluirViagem(id) {
        const confirmar = window.confirm(
            'Deseja realmente excluir esta viagem?'
        )

        if (!confirmar) return

        const { error } = await supabase
            .from('viagens')
            .delete()
            .eq('id', id)

        if (error) {
            alert('Erro ao excluir: ' + error.message)
        } else {
            alert('Viagem excluída com sucesso!')
            buscarViagens()
        }
    }

    return (
        <div className="pagina-viagens">
            <div className="cabecalho-viagens">
                <div>
                    <h1>Viagens cadastradas</h1>
                    <p>Gerencie as viagens da empresa.</p>
                </div>

                <Botao onClick={() => navegar('/NovaViagem')}>
                    + Nova viagem
                </Botao>
            </div>

            <div className="contador-viagens">
                <h3>Total de viagens</h3>
                <strong>{viagens.length}</strong>
            </div>

            {mensagem && <p className="erro">{mensagem}</p>}

            {carregando ? (
                <p>Carregando viagens...</p>
            ) : viagens.length === 0 ? (
                <p>Nenhuma viagem cadastrada.</p>
            ) : (
                <div className="tabela-container">
                    <table className="tabela-viagens">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Viagem</th>
                                <th>Destino</th>
                                <th>Veículo</th>
                                <th>Motorista</th>
                                <th>Ações</th>
                            </tr>
                        </thead>

                        <tbody>
                            {viagens.map(item => (
                                <tr key={item.id}>
                                    <td>{item.id}</td>
                                    <td>{item.viagem}</td>
                                    <td>{item.destino}</td>
                                    <td>{item.veiculo}</td>
                                    <td>{item.motorista}</td>

                                    <td className="acoes">
                                        <button
                                            onClick={() => navegar(`/DetalhesViagem/${item.id}`)}
                                        >
                                            Ver
                                        </button>

                                        <button
                                            onClick={() => navegar(`/EditarViagem/${item.id}`)}
                                        >
                                            Editar
                                        </button>

                                        <button
                                            className="excluir"
                                            onClick={() => excluirViagem(item.id)}
                                        >
                                            Excluir
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    )
}

export default Viagens
