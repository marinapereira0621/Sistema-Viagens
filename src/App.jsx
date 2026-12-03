
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { supabase } from './supabase'

import Login from './component/Login'
import PaginaLayout from './component/PaginaLayout'

import Viagens from './pages/Viagens'
import NovaViagem from './pages/NovaViagem'
import EditarViagem from './pages/EditarViagem'
import DetalhesViagem from './pages/DetalhesViagem'

function RotaProtegida({ children }) {
    const [sessao, setSessao] = useState(null)
    const [carregando, setCarregando] = useState(true)

    useEffect(() => {
        async function verificarSessao() {
            const { data } = await supabase.auth.getSession()
            setSessao(data.session)
            setCarregando(false)
        }

        verificarSessao()

        const { data: listener } = supabase.auth.onAuthStateChange(
            (_event, session) => {
                setSessao(session)
            }
        )

        return () => listener.subscription.unsubscribe()
    }, [])

    if (carregando) return <p>Carregando...</p>

    return sessao ? children : <Navigate to="/" replace />
}

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login />} />

                <Route path="/viagens" element={
                    <RotaProtegida>
                        <PaginaLayout>
                            <Viagens />
                        </PaginaLayout>
                    </RotaProtegida>
                } />

                <Route path="/NovaViagem" element={
                    <RotaProtegida>
                        <PaginaLayout>
                            <NovaViagem />
                        </PaginaLayout>
                    </RotaProtegida>
                } />

                <Route path="/EditarViagem/:id" element={
                    <RotaProtegida>
                        <PaginaLayout>
                            <EditarViagem />
                        </PaginaLayout>
                    </RotaProtegida>
                } />

                <Route path="/DetalhesViagem/:id" element={
                    <RotaProtegida>
                        <PaginaLayout>
                            <DetalhesViagem />
                        </PaginaLayout>
                    </RotaProtegida>
                } />

                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </BrowserRouter>
    )
}

export default App
