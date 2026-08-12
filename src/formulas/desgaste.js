class Desgaste {
  constructor(pista, piloto, carro) {
    this.pista = pista;
    this.piloto = piloto;
    this.carro = carro;
  }

  coefPiloto = () => {
    const coefCon = 0.0008;
    const coefTal = 0.0005;
    const coefExp = 0.0005;

    return (
      (1.0 + this.piloto.concentracao * coefCon) *
      (1.0 + this.piloto.talento * coefTal) *
      (1.0 + this.piloto.experiencia * coefExp)
    );
  };

  coefLvl = (pecaLvl) => {
    const coef_8 = -0.0121527777775693;
    const coef_7 = 0.459325396817217;
    const coef_6 = -7.260416666532;
    const coef_5 = 62.3194444432347;
    const coef_4 = -314.692708326878;
    const coef_3 = 942.090277756945;
    const coef_2 = -1580.53472218276;
    const coef_1 = 1227.63095234109;
    const coef_0 = -99.9999999836494;

    return (
      (coef_8 * pecaLvl ** 8.0 +
        coef_7 * pecaLvl ** 7.0 +
        coef_6 * pecaLvl ** 6.0 +
        coef_5 * pecaLvl ** 5.0 +
        coef_4 * pecaLvl ** 4.0 +
        coef_3 * pecaLvl ** 3.0 +
        coef_2 * pecaLvl ** 2.0 +
        coef_1 * pecaLvl ** 1.0 +
        coef_0 * pecaLvl ** 0.0) /
      10000.0
    );
  };

  desgastePeca = (sufixo, risco) => {
    const coefDesg = this.pista[`desgaste${sufixo}`];
    const coefLvl = this.coefLvl(this.carro[`${sufixo.toLowerCase()}Lvl`]);

    return Math.ceil((coefDesg * (1 + risco * coefLvl)) / this.coefPiloto());
  };

  desgastePecaTestes = (sufixo) => {
    return (
      Math.ceil((this.desgastePeca(sufixo, 67) / this.pista.numVoltas) * 10) /
      10 /
      3.7
    );
  };
}

export default Desgaste;
