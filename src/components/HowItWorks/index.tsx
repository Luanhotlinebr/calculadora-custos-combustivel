export function HowItWorks() {
  return (
    <div className="w-full max-w-md mx-auto p-6 bg-[#f4f6f0] rounded-2xl border border-[#e1e7da] text-[#2b331f] my-4">
      <h3 className="font-bold text-base text-[#1c2414] mb-4 tracking-wide">
        Como funciona
      </h3>

      <div className="space-y-4 text-sm md:text-base font-normal leading-relaxed opacity-90">
        <p>
          1. Insira a distância apenas da ida. O cálculo já dobra o valor para
          incluir a volta.
        </p>
        <p>
          2. Informe o consumo médio do seu veículo (quantos km ele faz por
          litro).
        </p>
        <p>3. Digite o valor atual do litro do combustível nos postos.</p>
      </div>
    </div>
  );
}
