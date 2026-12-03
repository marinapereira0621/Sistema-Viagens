
import './Botao.css'

function Botao({ children, onClick, tipo = 'button', cor = 'verde' }) {
    return (
        <button
            type={tipo}
            className={`botao botao-${cor}`}
            onClick={onClick}
        >
            {children}
        </button>
    )
}

export default Botao
