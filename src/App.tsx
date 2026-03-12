import { useMemo, useState } from "react";
import { generatePassword, generateExtendedPassword, validatePassword, calculateTotalPasswords, calculateProbabilityAB, calculateIncrease,} from "./utils/passwordUtils.ts";

export default function App() {
  const [password, setPassword] = useState("");
  const [extendedPassword, setExtendedPassword] = useState("");
  const [inputPassword, setInputPassword] = useState("");

  const totalPasswords = useMemo(() => calculateTotalPasswords(), []);
  const probabilityAB = useMemo(() => calculateProbabilityAB(), []);
  const increaseData = useMemo(() => calculateIncrease(), []);

  const handleGenerate = () => {
    setPassword(generatePassword());
  };

  const handleGenerateExtended = () => {
    setExtendedPassword(generateExtendedPassword());
  };

  const isValid = inputPassword ? validatePassword(inputPassword) : null;

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.title}>Ejercicio — Regla del Producto</h1>
        <p style={styles.subtitle}>
          Generación automática de contraseñas temporales
        </p>

        <section style={styles.card}>
          <h2 style={styles.sectionTitle}>Reglas</h2>
          <ul style={styles.list}>
            <li>La contraseña debe tener exactamente 8 caracteres.</li>
            <li>Los primeros 3 caracteres deben ser letras MAYÚSCULAS.</li>
            <li>Los siguientes 3 caracteres deben ser dígitos.</li>
            <li>Los últimos 2 caracteres deben ser símbolos: ! @ # $ %</li>
            <li>No se permiten repetidos dentro de cada sección.</li>
          </ul>
        </section>

        <section style={styles.card}>
          <h2 style={styles.sectionTitle}>1. Total de contraseñas posibles</h2>
          <p>
            Aplicando la Regla del Producto:
          </p>
          <p style={styles.formula}>
            26 × 25 × 24 × 10 × 9 × 8 × 5 × 4
          </p>
          <p>
            <strong>Total:</strong>{" "}
            {totalPasswords.toLocaleString("es-CO")} contraseñas
          </p>
        </section>

        <section style={styles.card}>
          <h2 style={styles.sectionTitle}>
            2. Probabilidad de que empiece exactamente con "AB"
          </h2>
          <p>
            Casos favorables:
          </p>
          <p style={styles.formula}>
            1 × 1 × 24 × 10 × 9 × 8 × 5 × 4
          </p>
          <p>
            <strong>Fracción simplificada:</strong> {probabilityAB.fraction}
          </p>
          <p>
            <strong>Porcentaje:</strong> {probabilityAB.percentage.toFixed(4)}%
          </p>
        </section>

        <section style={styles.card}>
          <h2 style={styles.sectionTitle}>
            3. Aumentando un 4.º dígito antes de los símbolos
          </h2>
          <p style={styles.formula}>
            26 × 25 × 24 × 10 × 9 × 8 × 7 × 5 × 4
          </p>
          <p>
            <strong>Nuevo total:</strong>{" "}
            {increaseData.extended.toLocaleString("es-CO")}
          </p>
          <p>
            <strong>Nuevas contraseñas posibles:</strong>{" "}
            {increaseData.difference.toLocaleString("es-CO")}
          </p>
          <p>
            <strong>Aumento porcentual:</strong>{" "}
            {increaseData.percentageIncrease.toFixed(2)}%
          </p>
        </section>

        <section style={styles.card}>
          <h2 style={styles.sectionTitle}>
            4. ¿Por qué la Regla del Producto y no la Regla de la Suma?
          </h2>
          <p style={styles.paragraph}>
            La Regla del Producto se usa porque la contraseña se construye en
            pasos consecutivos: primero letras, luego dígitos y luego símbolos.
            Como para formar una contraseña válida hay que cumplir todas esas
            etapas, se multiplican las opciones de cada una.
          </p>
          <p style={styles.paragraph}>
            La Regla de la Suma se usaría si se tratara de elegir entre casos
            excluyentes, por ejemplo un tipo de contraseña o otro tipo de
            contraseña. Aquí no ocurre eso, porque no es “letras o dígitos o
            símbolos”, sino “letras y dígitos y símbolos”.
          </p>
        </section>

        <section style={styles.card}>
          <h2 style={styles.sectionTitle}>Generador de contraseña base</h2>
          <button style={styles.button} onClick={handleGenerate}>
            Generar contraseña
          </button>
          {password && <p style={styles.result}>{password}</p>}
        </section>

        <section style={styles.card}>
          <h2 style={styles.sectionTitle}>Generador de contraseña extendida</h2>
          <button style={styles.button} onClick={handleGenerateExtended}>
            Generar contraseña extendida
          </button>
          {extendedPassword && <p style={styles.result}>{extendedPassword}</p>}
        </section>

        <section style={styles.card}>
          <h2 style={styles.sectionTitle}>Validador</h2>
          <input
            type="text"
            value={inputPassword}
            onChange={(e) => setInputPassword(e.target.value)}
            placeholder="Escribe una contraseña"
            style={styles.input}
          />
          {inputPassword && (
            <p
              style={{
                ...styles.validation,
                color: isValid ? "#15803d" : "#b91c1c",
              }}
            >
              {isValid
                ? "La contraseña cumple la regla base."
                : "La contraseña NO cumple la regla base."}
            </p>
          )}
        </section>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f8fafc",
    padding: "32px 16px",
    fontFamily: "Arial, sans-serif",
  },
  container: {
    maxWidth: "900px",
    margin: "0 auto",
  },
  title: {
    fontSize: "32px",
    marginBottom: "8px",
    color: "#0f172a",
  },
  subtitle: {
    fontSize: "18px",
    marginBottom: "24px",
    color: "#475569",
  },
  card: {
    background: "#ffffff",
    borderRadius: "16px",
    padding: "20px",
    marginBottom: "20px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
  },
  sectionTitle: {
    fontSize: "22px",
    marginBottom: "12px",
    color: "#1d4ed8",
  },
  list: {
    paddingLeft: "20px",
    lineHeight: 1.8,
    color: "#334155",
  },
  paragraph: {
    lineHeight: 1.7,
    color: "#334155",
    marginBottom: "10px",
  },
  formula: {
    background: "#e2e8f0",
    padding: "10px 14px",
    borderRadius: "10px",
    display: "inline-block",
    fontWeight: "bold",
    margin: "10px 0",
    color: "#0f172a",
  },
  button: {
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    padding: "12px 18px",
    cursor: "pointer",
    fontSize: "16px",
  },
  result: {
    marginTop: "12px",
    fontSize: "20px",
    fontWeight: "bold",
    color: "#0f172a",
    letterSpacing: "1px",
  },
  input: {
    width: "100%",
    maxWidth: "320px",
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid #cbd5e1",
    fontSize: "16px",
  },
  validation: {
    marginTop: "12px",
    fontWeight: "bold",
  },
};