import "./App.css";
import { useState } from "react";
import { Header } from "./components/Header";
import { HowItWorks } from "./components/HowItWorks";
import { ResultCard } from "./components/ResultCard";
import { CalculatorForm } from "./components/CalculatorForm";
import { calcularMétricas } from "./utils/calcularMetricas";
import { type InfoProps } from "./types/fuel";

function App() {
  const [info, setInfo] = useState<InfoProps | null>(null);
  const handleCalculate = (
    distancia: number,
    consumo: number,
    preco: number,
  ) => {
    const resultados = calcularMétricas(distancia, consumo, preco);
    setInfo(resultados);
  };
  return (
    <div className="bg-[#fafaf5]">
      <main className=" flex mx-auto flex-col justify-center items-center max-w-4xl  min-h-screen">
        <Header />
        <CalculatorForm onCalculate={handleCalculate} />
        <ResultCard info={info} />
        <HowItWorks />
      </main>
    </div>
  );
}

export default App;
