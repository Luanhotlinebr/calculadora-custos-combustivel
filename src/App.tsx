import "./App.css";
import { useState } from "react";

interface InfoProps {
  distanciaTotal?: number | string;
  combustivelNecessário?: number | string;
  custoTotal?: number | string;
}

function App() {
  let [distanciaInput, setDistanciaInput] = useState<number | "">(0);
  let [consumoInput, setConsumoInput] = useState<number | "">(0);
  let [precoLitro, setPrecoLitro] = useState<number | "">(1);
  let [info, setInfo] = useState<InfoProps | null>();

  const distancia = Number(distanciaInput);
  const consumo = Number(consumoInput);
  const preco = Number(precoLitro);

  let distanciaTotal: number = distancia * 2;
  let combustivelNecessário: number = distanciaTotal / consumo;

  function calcularCusto(
    distancia: number,
    consumo: number,
    e: React.FormEvent<HTMLFormElement>,
  ) {
    //(distancia t * 2 / consumo medio) * preco litro
    e.preventDefault();
    let custoTotal = ((distancia * 2) / consumo) * preco;
    setInfo({
      combustivelNecessário: combustivelNecessário,
      custoTotal: custoTotal,
      distanciaTotal: distanciaTotal,
    });
  }
  return (
    <div className="bg-[#fafaf5]">
      <main className=" flex mx-auto flex-col justify-center items-center max-w-4xl  min-h-screen">
        <div className="flex flex-col text-center my-6 px-4">
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
            Calculadora de Combustível
          </h1>
          <p className="font-light text-xl text-gray-600 mt-2 max-w-md mx-auto">
            Calcule o custo da sua viagem de forma rápida.
          </p>
        </div>

        <form
          onSubmit={(e) =>
            calcularCusto(Number(distanciaInput), Number(consumoInput), e)
          }
          className="max-w-md w-full flex flex-col items-center justify-center"
        >
          <div className="flex flex-col bg-white p-4 w-100 my-2 rounded-xl border border-gray-500">
            <label className="text-gray-700 font-medium text-xl">
              Distãncia de ida (km){" "}
            </label>
            <input
              className="my-2 border-b border-gray-500 p-1 focus:outline-none"
              type="number"
              min="0"
              step="0.01"
              required
              placeholder="Ex:150"
              value={distanciaInput}
              onChange={(e) => setDistanciaInput(Number(e.target.value))}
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
              onChange={(e) => setConsumoInput(Number(e.target.value))}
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
              onChange={(e) => setPrecoLitro(Number(e.target.value))}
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
        {info && Object.keys(info) && (
          <section className="w-full max-w-md mx-auto p-6 bg-white rounded-2xl border border-gray-200 shadow-md shadow-gray-100 text-gray-600">
            <h2 className="text-center font-bold text-xs tracking-wider text-[#717a40] uppercase mb-5">
              Resultado Estimado
            </h2>

            <div className="space-y-4">
              <div className="flex justify-between items-center text-sm">
                <span className="font-normal text-gray-500">
                  Distância total (ida/volta)
                </span>
                <span className="font-semibold text-gray-800 text-base">
                  {distancia * 2} km
                </span>
              </div>

              <div className="flex justify-between items-center text-sm">
                <span className="font-normal text-gray-500">
                  Combustível necessário
                </span>
                <span className="font-semibold text-gray-800 text-base">
                  {info?.combustivelNecessário
                    ? `${Number(info.combustivelNecessário).toFixed(2)} L`
                    : "0,00 L"}
                </span>
              </div>
            </div>

            <hr className="my-4 border-gray-100" />

            <div className="flex flex-col items-center justify-center bg-[#f7f9ee] rounded-xl p-4 border border-[#eef3d5]">
              <span className="text-xs uppercase font-bold tracking-wider text-[#717a40] mb-1">
                Custo Total de Combustível
              </span>
              <strong className="text-3xl font-extrabold text-[#397d44]">
                R$
                {info?.custoTotal ? Number(info.custoTotal).toFixed(2) : "0,00"}
              </strong>
            </div>
          </section>
        )}
        <div className="w-full max-w-md mx-auto p-6 bg-[#f4f6f0] rounded-2xl border border-[#e1e7da] text-[#2b331f] my-4">
          <h3 className="font-bold text-base text-[#1c2414] mb-4 tracking-wide">
            Como funciona
          </h3>

          <div className="space-y-4 text-sm md:text-base font-normal leading-relaxed opacity-90">
            <p>
              1. Insira a distância apenas da ida. O cálculo já dobra o valor
              para incluir a volta.
            </p>
            <p>
              2. Informe o consumo médio do seu veículo (quantos km ele faz por
              litro).
            </p>
            <p>3. Digite o valor atual do litro do combustível nos postos.</p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
