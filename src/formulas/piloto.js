const calcularOA = (piloto) => {
  return (
    0.132 +
    0.166 * piloto.concentracao +
    0.249 * piloto.talento +
    0.146 * piloto.agressividade +
    0.0824 * piloto.experiencia +
    0.124 * piloto.conhecimentoTecnico +
    0.147 * piloto.resistencia +
    0.0829 * piloto.carisma +
    0.0828 * piloto.motivacao -
    0.0827 * piloto.peso
  );
};

export const calcularOAGMT = (piloto) => {
  return (
    (8 * piloto.concentracao +
      12 * piloto.talento +
      7 * piloto.agressividade +
      4 * piloto.experiencia +
      6 * piloto.conhecimentoTecnico +
      7 * piloto.resistencia +
      4 * piloto.carisma +
      4 * piloto.motivacao -
      4 * piloto.peso) /
    48
  );
};

export const calcularZS = (piloto) => {
  return (
    135.0107 -
    0.10172 * piloto.experiencia -
    0.30014 * piloto.conhecimentoTecnico
  );
};

export default calcularOA;
