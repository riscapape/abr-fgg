const calcularEstrategias = (
  fuel,
  tempoPit,
  difCompostos,
  pista,
  durabilidade,
  risco
) => {
  const numPits = [0, 1, 2, 3, 4, 5, 6, 7];
  const estrategias = [];
  const maxStint = numPits.map((num) => {
    return Math.ceil(pista.numVoltas / (num + 1.0));
  });

  numPits.map((num) => {
    const supermacio = fuel.estrategiaSupermacio(tempoPit, num, 7);
    const macio = fuel.estrategiaMacio(tempoPit, num, 7, difCompostos);
    const medio = fuel.estrategiaMedio(tempoPit, num, 7, difCompostos);
    const duro = fuel.estrategiaDuro(tempoPit, num, 7, difCompostos);
    const chuva = fuel.estrategiaChuva(tempoPit, num, 7, difCompostos);

    const maxKm = maxStint[num] * pista.volta;

    const desgSupermacio = durabilidade.desgasteSupermacios(risco);
    const desgMacio = durabilidade.desgasteMacios(risco);
    const desgMedio = durabilidade.desgasteMedios(risco);
    const desgDuro = durabilidade.desgasteDuros(risco);
    const desgChuva = durabilidade.desgasteChuva(risco);

    estrategias.push(
      {
        id: `supermacio${num}`,
        pneu: 'supermacio',
        pits: num,
        nome: `Supermacio - ${num} pit${num > 1 ? 's' : ''}`,
        perda: supermacio,
        desgaste: desgSupermacio,
        maxKm: maxKm,
        valida: desgSupermacio - maxKm > pista.volta ? true : false,
        sobraPneu: (desgSupermacio - maxKm) / desgSupermacio,
      },
      {
        id: `macio${num}`,
        pneu: 'macio',
        pits: num,
        nome: `Macio - ${num} pit${num > 1 ? 's' : ''}`,
        perda: macio,
        desgaste: desgMacio,
        maxKm: maxKm,
        valida: desgMacio - maxKm > pista.volta ? true : false,
        sobraPneu: (desgMacio - maxKm) / desgMacio,
      },
      {
        id: `medio${num}`,
        pneu: 'medio',
        pits: num,
        nome: `Médio - ${num} pit${num > 1 ? 's' : ''}`,
        perda: medio,
        desgaste: desgMedio,
        maxKm: maxKm,
        valida: desgMedio - maxKm > pista.volta ? true : false,
        sobraPneu: (desgMedio - maxKm) / desgMedio,
      },
      {
        id: `duro${num}`,
        pneu: 'duro',
        pits: num,
        nome: `Duro - ${num} pit${num > 1 ? 's' : ''}`,
        perda: duro,
        desgaste: desgDuro,
        maxKm: maxKm,
        valida: desgDuro - maxKm > pista.volta ? true : false,
        sobraPneu: (desgDuro - maxKm) / desgDuro,
      },
      {
        id: `chuva${num}`,
        pneu: 'chuva',
        pits: num,
        nome: `Chuva - ${num} pit${num > 1 ? 's' : ''}`,
        perda: chuva,
        desgaste: desgChuva,
        maxKm: maxKm,
        valida: desgChuva - maxKm > pista.volta ? true : false,
        sobraPneu: (desgChuva - maxKm) / desgChuva,
      }
    );
    return true;
  });

  return estrategias;
};

export default calcularEstrategias;
