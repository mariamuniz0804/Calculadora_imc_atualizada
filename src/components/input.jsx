import css from "../App.module.css";

export default function Input({ titulo, placeholder, acao, valor, tipo }) {
    return (
        <div>
            <p className={css.texto}>{titulo}</p>
            <input
                className={css.input}
                type={tipo}
                onChange={acao}
                value={valor}
                placeholder={placeholder}
            />
        </div>
    );
}