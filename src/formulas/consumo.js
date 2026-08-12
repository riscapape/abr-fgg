class Consumo {
  constructor(pista, carro) {
    this.pista = pista;
    this.carro = carro;
  }

  consumoSeco = () => {
    const consumo = ["Muito Baixo", "Baixo", "Médio", "Alto", "Muito Alto"];
    const COEF_SECO = 0.645;
    //const COEF_CHUVA = 0.44;

    return (
      COEF_SECO *
      1.05 ** consumo.indexOf(this.pista.consumo) *
      (1 + (this.carro.motLvl * 1.8 + this.carro.eleLvl * 1.2 - 15) * -0.0096)
    );
  };

  consumoChuva = () => {
    return this.consumoSeco() * this.pista.coefChuva;
  };

  consumoMax = () => {
    return Math.ceil(
      Math.ceil((this.consumoSeco() * this.pista.km) / 8.0) * 8.0
    );
  };

  perdaPorCombustivel = (pits) => {
    const COEF_PERDA = 0.00125;

    return (
      this.consumoMax() *
      COEF_PERDA *
      this.pista.numVoltas *
      this.pista.volta *
      ((1.0 / (pits + 1.0)) * 2.0)
    );
  };

  perdaPorPits = (tempoPit, pits) => {
    return parseFloat((this.pista.pits + tempoPit) * pits);
  };

  estrategiaSupermacio = (tempoPit, numPits, maxPits) => {
    return (
      this.perdaPorCombustivel(numPits) -
      this.perdaPorCombustivel(maxPits) +
      this.perdaPorPits(tempoPit, numPits)
    );
  };

  estrategiaMacio = (tempoPit, numPits, maxPits, difCompostos) => {
    return (
      this.estrategiaSupermacio(tempoPit, numPits, maxPits) +
      difCompostos * this.pista.numVoltas
    );
  };

  estrategiaMedio = (tempoPit, numPits, maxPits, difCompostos) => {
    return (
      this.estrategiaSupermacio(tempoPit, numPits, maxPits) +
      difCompostos * this.pista.numVoltas * 2.0
    );
  };

  estrategiaDuro = (tempoPit, numPits, maxPits, difCompostos) => {
    return (
      this.estrategiaSupermacio(tempoPit, numPits, maxPits) +
      difCompostos * this.pista.numVoltas * 3.0
    );
  };

  estrategiaChuva = (tempoPit, numPits, maxPits, difCompostos) => {
    return (
      this.estrategiaSupermacio(tempoPit, numPits, maxPits) +
      difCompostos * this.pista.numVoltas * 999.0
    );
  };
}

export default Consumo;
