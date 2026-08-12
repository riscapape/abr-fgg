import { useState } from "react";
import { Link } from "react-router-dom";
import ModalPistaPneu from "./ModalPistaPneu";

const Select = ({ label, state, setState, data, editavel }) => {
  const [abrir, setAbrir] = useState(false);
  return (
    <>
      {label && <label className="label is-small">{label}</label>}
      {editavel ? (
        <div className="select is-small">
          <select
            defaultValue={state.id}
            onChange={(evt) => {
              setState(() => data.filter((d) => evt.target.value === d.id)[0]);
            }}
          >
            {data.map((d) => {
              return (
                <option key={d.id} value={d.id}>
                  {d.nome}
                </option>
              );
            })}
          </select>
        </div>
      ) : (
        <div>
          <Link
            to="#"
            style={{ textDecoration: "underline" }}
            className="subtitle is-6"
            onClick={() => setAbrir(true)}
          >
            {state.nome}
          </Link>
        </div>
      )}
      <ModalPistaPneu
        abrir={abrir}
        setAbrir={setAbrir}
        pista={!!state.pais}
        state={state}
      >
        <p>{state.nome}</p>
      </ModalPistaPneu>
    </>
  );
};

export default Select;
