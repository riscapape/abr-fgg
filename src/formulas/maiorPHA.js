const maiorPHA = (corrida) => {
  if (
    corrida.potencia > corrida.dirigibilidade &&
    corrida.potencia > corrida.aceleracao
  ) {
    return 'P';
  } else if (
    corrida.dirigibilidade > corrida.potencia &&
    corrida.dirigibilidade > corrida.aceleracao
  ) {
    return 'H';
  } else if (
    corrida.aceleracao > corrida.potencia &&
    corrida.aceleracao > corrida.dirigibilidade
  ) {
    return 'A';
  }
};

export default maiorPHA;
