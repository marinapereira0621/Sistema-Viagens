
import { Link } from 'react-router-dom'
import './MenuLateral.css'

function MenuLateral() {
    return (
        <aside className="menu-lateral">
            <h2>Rota Livre</h2>

            <nav>
                <Link to="/viagens">✈ Viagens</Link>
                <Link to="/NovaViagem">＋ Nova Viagem</Link>
            </nav>
        </aside>
    )
}

export default MenuLateral
