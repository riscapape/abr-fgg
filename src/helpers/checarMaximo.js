const checarMaximo = (evt) => {
  const { max, value, min } = evt.target;
  if (value < 0) return isNaN(parseInt(min)) ? '' : parseInt(min);

  if (parseInt(value) > parseInt(max)) {
    return parseInt(max);
  }
  return isNaN(parseInt(value)) ? '' : parseInt(value);
};

export default checarMaximo;
