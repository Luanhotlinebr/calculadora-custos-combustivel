import { useState } from "react";

interface CalculatorFormProps {
  onCalculate: (distancia: number, consumo: number, preco: number) => void;
}

export function CalculatorForm({ onCalculate }: CalculatorFormProps) {
  const [distanciaInput, setDistanciaInput] = useState<number | "">(0);
  const [consumoInput, setConsumoInput] = useState<number | "">(0);
  const [precoLitro, setPrecoLitro] = useState<number | "">(1);

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const distancia = Number(distanciaInput) || 0;
    const consumo = Number(consumoInput) || 0;
    const preco = Number(precoLitro) || 0;
    onCalculate(distancia, consumo, preco);
  };

  const handleInputChange = (
    value: string,
    setState: (val: number | "") => void,
  ) => {
    setState(value === "" ? "" : Number(value));
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md w-full flex flex-col items-center justify-center"
    >
      <div className="flex flex-col bg-white p-4 w-100 my-2 rounded-xl border border-gray-500">
        <label className="text-gray-700 font-medium text-xl">
          Distância de ida (km){" "}
        </label>
        <input
          className="my-2 border-b border-gray-500 p-1 focus:outline-none"
          type="number"
          min="0"
          step="0.01"
          required
          placeholder="Ex:150"
          value={distanciaInput}
          onChange={(e) => handleInputChange(e.target.value, setDistanciaInput)}
        />
      </div>
      <div className="flex flex-col bg-white p-4 w-100 my-2 rounded-xl border border-gray-500">
        <label className="text-gray-700 font-medium text-xl">
          Consumo médio do veículo(km/l){" "}
        </label>
        <input
          className="my-2 border-b border-gray-500 p-1 focus:outline-none"
          type="number"
          min="0"
          step="0.01"
          required
          placeholder="Ex:12,5"
          value={consumoInput}
          onChange={(e) => handleInputChange(e.target.value, setConsumoInput)}
        />
      </div>
      <div className="flex flex-col bg-white p-4 w-100 my-2 rounded-xl border border-gray-500">
        <label className="text-gray-700 font-medium text-xl">
          Preço do litro (R$)
        </label>
        <input
          className="my-2 border-b border-gray-500 p-1 focus:outline-none"
          type="number"
          min="0"
          step="0.01"
          required
          placeholder="Ex:6,40"
          value={precoLitro}
          onChange={(e) => handleInputChange(e.target.value, setPrecoLitro)}
        />
      </div>
      <button
        type="submit"
        value="Calcular"
        className="w-full p-3 text-white border rounded-full bg-[#397d44] my-1 hover:bg-[#224b29] hover:cursor-pointer transition"
      >
        Calcular
      </button>
    </form>
  );
}
