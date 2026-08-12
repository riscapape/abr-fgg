import checarMaximo from './checarMaximo';

const PilotoColuna = ({ nome, atributo, piloto, setPiloto, max, editavel }) => {
  return (
    <tr>
      <td>{nome}</td>
      {editavel ? (
        <td className="p-0 m-0">
          <input
            className="input is-static has-text-centered mr-0 has-background-white is-small"
            type="number"
            min="0"
            max={max}
            value={piloto[atributo]}
            onChange={(evt) =>
              setPiloto({ ...piloto, [atributo]: checarMaximo(evt) })
            }
            onBlur={() =>
              piloto[atributo] === '' && setPiloto({ ...piloto, [atributo]: 0 })
            }
          />
        </td>
      ) : (
        <td className="has-text-centered">{piloto[atributo]}</td>
      )}
    </tr>
  );
};

export default PilotoColuna;
