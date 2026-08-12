class AjusteAsas {
  constructor(asas) {
    this.asas = asas;
    this.split1 = (this.asas.asaD1 - this.asas.asaT1) / 2.0;
    this.split2 = (this.asas.asaD2 - this.asas.asaT2) / 2.0;
    this.split3 = (this.asas.asaD3 - this.asas.asaT3) / 2.0;
    this.tempo1 = this.asas.min1 * 60 + this.asas.seg1 + this.asas.mil1 / 1000;
    this.tempo2 = this.asas.min2 * 60 + this.asas.seg2 + this.asas.mil2 / 1000;
    this.tempo3 = this.asas.min3 * 60 + this.asas.seg3 + this.asas.mil3 / 1000;
  }

  calculoDa = () => {
    return (
      this.split1 * this.tempo2 +
      this.split2 * this.tempo3 +
      this.split3 * this.tempo1 -
      this.split3 * this.tempo2 -
      this.split2 * this.tempo1 -
      this.split1 * this.tempo3
    );
  };

  calculoDb = () => {
    return (
      this.split2 ** 2 * this.tempo1 +
      this.split3 ** 2 * this.tempo2 +
      this.split1 ** 2 * this.tempo3 -
      this.split3 ** 2 * this.tempo1 -
      this.split1 ** 2 * this.tempo2 -
      this.split2 ** 2 * this.tempo3
    );
  };

  calculoAjuste = () => {
    const a = this.calculoDa();
    const b = this.calculoDb();
    if (a === 0) {
      return 0;
    }

    return (-1 * b) / (2 * a);
  };
}

export default AjusteAsas;
