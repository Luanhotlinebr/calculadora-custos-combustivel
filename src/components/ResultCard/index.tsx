import { type InfoProps } from "../../types/fuel";

// Definimos que o componente espera receber a propriedade "info"
interface ResultCardProps {
  info: InfoProps | null;
}

export function ResultCard({ info }: ResultCardProps) {
  if (!info) return null;
  return (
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
            {info.distanciaTotal} km
          </span>
        </div>

        <div className="flex justify-between items-center text-sm">
          <span className="font-normal text-gray-500">
            Combustível necessário
          </span>
          <span className="font-semibold text-gray-800 text-base">
            {info.combustivelNecessário.toFixed(2)} L
          </span>
        </div>
      </div>

      <hr className="my-4 border-gray-100" />

      <div className="flex flex-col items-center justify-center bg-[#f7f9ee] rounded-xl p-4 border border-[#eef3d5]">
        <span className="text-xs uppercase font-bold tracking-wider text-[#717a40] mb-1">
          Custo Total de Combustível
        </span>
        <strong className="text-3xl font-extrabold text-[#397d44]">
          R$ {info.custoTotal.toFixed(2)}
        </strong>
      </div>
    </section>
  );
}
