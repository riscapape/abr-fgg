const wingSplit = (pista, setupAsa, carro, piloto, temperatura, clima) => {
  const coefClima = clima === 'chuva' ? 58.8818967363256 : 0.0;

  return (
    pista.wingBase +
    piloto.talento * -0.246534498671854 +
    (3.69107049712848 * (carro.asdLvl + carro.astLvl)) / 2 +
    setupAsa * -0.189968386659174 +
    temperatura * 0.376337780506523 +
    coefClima
  );
};

export default wingSplit;
