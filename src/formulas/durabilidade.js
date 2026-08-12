class Durabilidade {
  constructor(pista, pneu, temperatura, piloto, carro) {
    this.pista = pista;
    this.pneu = pneu;
    this.temperatura = temperatura;
    this.piloto = piloto;
    this.carro = carro;
  }

  calcularDurabilidade = () => {
    const durabilidade =
      (100 / this.pista.coefDurab) *
      this.pneu.coefDurab *
      0.9885 ** this.temperatura *
      1.00927 ** (this.carro.susLvl - 1) *
      1.00023 ** this.piloto.experiencia *
      0.99985 ** this.piloto.peso *
      0.99967 ** this.piloto.agressividade;

    return durabilidade;
  };

  desgasteSupermacios = (risco) => {
    const COEF_SUPERMACIO = 0.99816;

    return this.calcularDurabilidade() * COEF_SUPERMACIO ** risco;
  };

  desgasteMacios = (risco) => {
    const COEF_MACIO = 0.99709;

    return this.calcularDurabilidade() * 1.354 * COEF_MACIO ** risco;
  };

  desgasteMedios = (risco) => {
    const COEF_MEDIO = 0.99637;

    return this.calcularDurabilidade() * 1.354 ** 2 * COEF_MEDIO ** risco;
  };

  desgasteDuros = (risco) => {
    const COEF_DURO = 0.99585;

    return this.calcularDurabilidade() * 1.354 ** 3 * COEF_DURO ** risco;
  };

  desgasteChuva = (risco) => {
    const COEF_CHUVA = 0.99608;

    return this.calcularDurabilidade() * 1.354 ** 4 * COEF_CHUVA ** risco;
  };
}

export default Durabilidade;
