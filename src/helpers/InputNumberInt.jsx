import checarMaximo from "./checarMaximo";

const InputNumberInt = ({ label, state, setState, max, min = 0 }) => {
  return (
    <>
      {label && <label className="label is-small">{label}</label>}
      <input
        className="input has-text-centered is-small"
        type="number"
        min={min}
        max={max}
        value={state}
        onChange={(evt) => setState(checarMaximo(evt))}
        onBlur={() => (state === "" || state < min) && setState(min)}
      />
    </>
  );
};

export default InputNumberInt;
