import { useState } from "react";
import Input from "./components/input.jsx";
import css from "../src/App.module.css";

export default function App() {

    const [imc, setImc] = useState();
    const [peso, setPeso] = useState(0);
    const [altura, setAltura] = useState(0);

    function alterarPeso(e){
        setPeso(e.target.value);
    }

    function alterarAltura(e){
        setAltura(e.target.value);
    }

    function calcularImc(){
        setImc(peso / (altura * altura));
    }

    return (
        <div className={css.container}>

            <h1 className={css.titulo}>Calculadora IMC</h1>

            <Input
                titulo="Peso"
                placeholder="Digite seu peso"
                valor={peso}
                acao={alterarPeso}
                tipo="number"
            />

            <Input
                titulo="Altura"
                placeholder="Digite sua altura"
                valor={altura}
                acao={alterarAltura}
                tipo="number"
            />

            <button
                className={css.botao}
                onClick={calcularImc}
            >
                Calcular IMC
            </button>

            {imc > 0 && (
                <p className={css.resultado}>
                    Seu IMC é <b>{imc}</b>
                </p>
            )}

            {(imc > 0 && imc < 18.5) && <p>Você está com Magreza</p>}
            {(imc >= 18.5 && imc <= 24.9) && <p>Normal</p>}
            {(imc >= 25 && imc <= 29.9) && <p>Sobrepeso</p>}
            {(imc >= 30 && imc <= 39.9) && <p>Obesidade</p>}
            {(imc >= 40 ) && <p>Obesidade Grave</p>}

        </div>
    );
}