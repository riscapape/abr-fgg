class Setup {
  constructor(pista, temperatura, clima, piloto, carro) {
    this.pista = pista;
    this.temperatura = temperatura;
    this.clima = clima;
    this.piloto = piloto;
    this.carro = carro;
  }

  calcularAsas = () => {
    const climaCoef = this.clima === 'chuva' ? 0.3 : 5.75;
    const rainOffset = this.clima === 'chuva' ? 281.0 : 0.0;

    return Math.max(
      0,
      Math.min(
        999,
        Math.round(
          (this.pista.setupAsa + this.temperatura * climaCoef + rainOffset) *
            ((765 - this.piloto.talento) / 765) +
            -10 * this.carro.chaLvl +
            15 * this.carro.asdLvl +
            15 * this.carro.astLvl +
            -8 * this.carro.assLvl +
            (25 * this.carro.chaWear) / 100 +
            (-28 * this.carro.asdWear) / 100 +
            (-28 * this.carro.astWear) / 100 +
            (15 * this.carro.assWear) / 100
        )
      )
    );
  };

  calcularMotor = () => {
    const climaCoef = this.clima === 'chuva' ? 0.8 : -3.0;
    const rainOffset = this.clima === 'chuva' ? -193.5 : 0.0;

    return Math.max(
      0,
      Math.min(
        999,
        Math.round(
          (this.pista.setupMot -
            -30.0 +
            this.temperatura * climaCoef +
            rainOffset) *
            ((-605 - this.piloto.experiencia) / -605) +
            -30.0 +
            0.3 * this.piloto.agressividade +
            16 * this.carro.motLvl +
            5 * this.carro.radLvl +
            3 * this.carro.eleLvl +
            (-50 * this.carro.motWear) / 100 +
            (-7 * this.carro.radWear) / 100 +
            (-5 * this.carro.eleWear) / 100
        )
      )
    );
  };

  calcularFreios = () => {
    const climaCoef = this.clima === 'chuva' ? 4.0 : 6.0;
    const rainOffset = this.clima === 'chuva' ? 105.5 : 0.0;

    return Math.max(
      0,
      Math.min(
        999,
        Math.round(
          this.pista.setupFre +
            this.temperatura * climaCoef +
            rainOffset +
            -0.5 * this.piloto.talento +
            6 * this.carro.chaLvl +
            -29 * this.carro.freLvl +
            6 * this.carro.eleLvl +
            (-14 * this.carro.chaWear) / 100 +
            (71 * this.carro.freWear) / 100 +
            (-9 * this.carro.eleWear) / 100
        )
      )
    );
  };

  calcularCambio = () => {
    const climaCoef = this.clima === 'chuva' ? -8.0 : -4.0;
    const rainOffset = this.clima === 'chuva' ? -4.5 : 0.0;

    return Math.max(
      0,
      Math.min(
        999,
        Math.round(
          this.pista.setupCam +
            this.temperatura * climaCoef +
            rainOffset +
            0.5 * this.piloto.concentracao +
            -41 * this.carro.camLvl +
            9 * this.carro.eleLvl +
            (108 * this.carro.camWear) / 100 +
            (-14 * this.carro.eleWear) / 100
        )
      )
    );
  };

  calcularSuspensao = () => {
    const climaCoef = this.clima === 'chuva' ? -1.0 : -6.0;
    const rainOffset =
      this.clima === 'chuva'
        ? this.piloto.conhecimentoTecnico * 0.11 + -258.0
        : 0.0;

    return Math.max(
      0,
      Math.min(
        999,
        Math.round(
          this.pista.setupSus +
            this.temperatura * climaCoef +
            rainOffset +
            0.75 * this.piloto.experiencia +
            2.0 * this.piloto.peso +
            -14 * this.carro.chaLvl +
            -12 * this.carro.assLvl +
            6 * this.carro.latLvl +
            31 * this.carro.susLvl +
            (36 * this.carro.chaWear) / 100 +
            (22 * this.carro.assWear) / 100 +
            (-11 * this.carro.latWear) / 100 +
            (-69 * this.carro.susWear) / 100
        )
      )
    );
  };
}

export default Setup;
