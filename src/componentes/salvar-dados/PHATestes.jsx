import checarMaximo from '../../helpers/checarMaximo';

const PHATestes = ({ phaTestes, setPHATestes }) => {
  return (
    <div className="table-container">
      <p className="label is-small">PHA dos Testes</p>
      <table className="table is-bordered has-background-light is-size-7">
        <thead>
          <tr className="has-text-centered">
            <th>P</th>
            <th>H</th>
            <th>A</th>
          </tr>
        </thead>
        <tbody>
          <tr className="has-text-centered">
            <td className="p-0 m-0 has-background-white">
              <input
                className="input has-text-centered is-static has-background-white is-small"
                type="number"
                min="0"
                max="50"
                value={phaTestes.p}
                onChange={(evt) =>
                  setPHATestes({
                    ...phaTestes,
                    p: checarMaximo(evt),
                  })
                }
                onBlur={() =>
                  phaTestes.p === '' &&
                  setPHATestes({
                    ...phaTestes,
                    p: 0,
                  })
                }
              />
            </td>
            <td className="p-0 m-0 has-background-white">
              <input
                className="input has-text-centered is-static has-background-white is-small"
                type="number"
                min="0"
                max="50"
                value={phaTestes.h}
                onChange={(evt) =>
                  setPHATestes({
                    ...phaTestes,
                    h: checarMaximo(evt),
                  })
                }
                onBlur={() =>
                  phaTestes.h === '' &&
                  setPHATestes({
                    ...phaTestes,
                    h: 0,
                  })
                }
              />
            </td>
            <td className="p-0 m-0 has-background-white">
              <input
                className="input has-text-centered is-static has-background-white is-small"
                type="number"
                min="0"
                max="50"
                value={phaTestes.a}
                onChange={(evt) =>
                  setPHATestes({
                    ...phaTestes,
                    a: checarMaximo(evt),
                  })
                }
                onBlur={() =>
                  phaTestes.a === '' &&
                  setPHATestes({
                    ...phaTestes,
                    a: 0,
                  })
                }
              />
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default PHATestes;
