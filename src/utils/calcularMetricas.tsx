// src/utils/fuelCalculations.ts
import { type InfoProps } from "../types/fuel";

export function calcularMétricas(
  distancia: number,
  consumo: number,
  preco: number,
): InfoProps {
  // Prevenção contra divisão por zero.
  // Se o consumo for 0 ou negativo, retornamos tudo zerado.
  if (consumo <= 0) {
    return {
      distanciaTotal: 0,
      combustivelNecessário: 0,
      custoTotal: 0,
    };
  }

  // Lógica de negócio exata que você já havia criado
  const distanciaTotal = distancia * 2; // Ida e volta
  const combustivelNecessário = distanciaTotal / consumo;
  const custoTotal = combustivelNecessário * preco;

  return {
    distanciaTotal,
    combustivelNecessário,
    custoTotal,
  };
}
