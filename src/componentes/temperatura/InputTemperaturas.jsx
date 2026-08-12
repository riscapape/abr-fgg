import checarMaximo from '../../helpers/checarMaximo';

const InputTemperaturas = ({
  label,
  state,
  atributo,
  setState,
  max,
  min = 0,
}) => {
  return (
    <>
      {label && <label className="label is-small">{label}</label>}
      <input
        className="input has-text-centered is-small"
        type="number"
        min={min}
        max={max}
        value={state[`${atributo}`]}
        onChange={(evt) =>
          setState({ ...state, [`${atributo}`]: checarMaximo(evt) })
        }
        onBlur={() =>
          (state[`${atributo}`] === '' || state[`${atributo}`] < min) &&
          setState({ ...state, [`${atributo}`]: min })
        }
      />
    </>
  );
};

export default InputTemperaturas;
