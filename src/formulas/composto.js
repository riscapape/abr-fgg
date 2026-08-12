const composto = (pista, temperatura, pneu) => {
  return (pista.coefPneu * (50.0 - temperatura) + pneu.coefTemp).toFixed(3);
};

export default composto;
