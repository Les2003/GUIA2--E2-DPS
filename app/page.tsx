"use client";

import { useState } from "react";
import styles from "./page.module.css";

type Operacion = "suma" | "resta" | "multi" | "div" | "pot" | "raiz";

export default function Home() {
  const [num1, setNum1] = useState<string>("");
  const [num2, setNum2] = useState<string>("");
  const [resultado, setResultado] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const calcular = (op: Operacion): void => {
    setError(null);
    setResultado(null);
    const a = parseFloat(num1);
    const b = parseFloat(num2);

    // Permitir que b sea NaN únicamente si la operación es raíz cuadrada
    if (isNaN(a) || (isNaN(b) && op !== "raiz")) {
      setError("Ingrese números válidos");
      return;
    }
    if (op === "div" && b === 0) {
      setError("Error: División por cero");
      return;
    }
    if (op === "raiz" && a < 0) {
      setError("Error: Raíz negativa");
      return;
    }

    const resultados: Record<Operacion, number> = {
      suma:  a + b,
      resta: a - b,
      multi: a * b,
      div:   a / b,
      pot:   Math.pow(a, b),
      raiz:  Math.sqrt(a),
    };

    setResultado(`Resultado: ${Math.round(resultados[op] * 1e10) / 1e10}`);
  };

  const limpiar = (): void => {
    setNum1("");
    setNum2("");
    setResultado(null);
    setError(null);
  };

  // Mapeo para mostrar nombres limpios e interactivos en los botones
  const botones: { id: Operacion; texto: string }[] = [
    { id: "suma", texto: "Sumar" },
    { id: "resta", texto: "Restar" },
    { id: "multi", texto: "Multiplicar" },
    { id: "div", texto: "Dividir" },
    { id: "pot", texto: "Potencia" },
    { id: "raiz", texto: "Raíz Cuadrada" },
  ];

  return (
    <main className={styles.main}>
      <div className={styles.calculadora}>
        <h2>Calculadora</h2>
        
        <input
          type="number"
          value={num1}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNum1(e.target.value)}
          placeholder="Número 1"
        />
        <input
          type="number"
          value={num2}
          // Deshabilitamos el input 2 si se va a calcular una raíz cuadrada para guiar al usuario
          disabled={error === null && num1 !== "" && !isNaN(parseFloat(num1)) && num2 === "" && resultado !== null}
          placeholder={error?.includes("Raíz") ? "No requerido" : "Número 2"}
          value={num2}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNum2(e.target.value)}
        />

        <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", marginTop: "0.5rem" }}>
          {botones.map((btn) => (
            <button key={btn.id} onClick={() => calcular(btn.id)}>
              {btn.texto}
            </button>
          ))}
          <button onClick={limpiar} style={{ background: "#5a6a7e" }}>
            Limpiar
          </button>
        </div>

        {/* Renderizado condicional usando tus estilos definidos en el CSS */}
        {resultado && <p>{resultado}</p>}
        {error && <p className={styles.error}>{error}</p>}
      </div>
    </main>
  );
}