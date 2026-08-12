import AjusteAsas from '../../formulas/asas';
import checarMaximo from '../../helpers/checarMaximo';
import { useDB } from '../../contexts/DBContext';

const TabelaAjuste = ({ pista }) => {
  const { asa, setAsa } = useDB();

  const ajustes = [1, 2, 3];

  const diferenca = new AjusteAsas(asa);

  return (
    <>
      <div className="column is-narrow">
        <div className="table-container">
          <p className="label is-small">Indicação do ajuste de asas</p>
          <table className="table is-bordered has-text-centered has-background-light is-size-7">
            <thead>
              <tr className="has-text-centered">
                <th>Ajuste</th>
                <th>Diferença</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Iguais</td>
                <td>0</td>
              </tr>
              <tr>
                <td>1</td>
                <td>{pista.setupSplit}</td>
              </tr>
              <tr>
                <td>2</td>
                <td>{pista.setupSplit * 2}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="label is-small">Diferença ideal</p>
        <div className="table-container">
          <table className="table is-bordered has-text-centered has-background-light is-size-7">
            <thead>
              <tr className="has-text-centered">
                <th>Diferença de Asas</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{parseInt(diferenca.calculoAjuste())}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <div className="column is-narrow">
        <div className="table-container">
          <p className="label is-small">Ajustes de Asas</p>
          <table className="table is-bordered has-text-centered has-background-light is-size-7">
            <thead>
              <tr>
                <th colSpan="3">Ajuste de Asas</th>
                <th colSpan="3">Tempo de Volta</th>
              </tr>
              <tr className="has-text-centered">
                <th>#</th>
                <th>Asa D</th>
                <th>Asa T</th>
                <th>min</th>
                <th>seg</th>
                <th>mil</th>
              </tr>
            </thead>
            <tbody>
              {ajustes.map((a) => {
                return (
                  <tr key={a}>
                    <td>{a === 1 ? 'Iguais' : a - 1}</td>
                    <td className="p-0 m-0">
                      <input
                        className="input has-text-centered is-static has-background-white is-small"
                        type="number"
                        min="0"
                        max="999"
                        value={asa[`asaD${a}`]}
                        onChange={(evt) =>
                          setAsa({
                            ...asa,
                            [`asaD${a}`]: checarMaximo(evt),
                          })
                        }
                        onBlur={() =>
                          asa[`asaD${a}`] === '' &&
                          setAsa({
                            ...asa,
                            [`asaD${a}`]: 0,
                          })
                        }
                      />
                    </td>
                    <td className="p-0 m-0">
                      <input
                        className="input has-text-centered is-static has-background-white is-small"
                        type="number"
                        min="0"
                        max="999"
                        value={asa[`asaT${a}`]}
                        onChange={(evt) =>
                          setAsa({
                            ...asa,
                            [`asaT${a}`]: checarMaximo(evt),
                          })
                        }
                        onBlur={() =>
                          asa[`asaT${a}`] === '' &&
                          setAsa({
                            ...asa,
                            [`asaT${a}`]: 0,
                          })
                        }
                      />
                    </td>
                    <td className="p-0 m-0">
                      <input
                        className="input has-text-centered is-static has-background-white is-small"
                        type="number"
                        min="0"
                        max="2"
                        value={asa[`min${a}`]}
                        onChange={(evt) =>
                          setAsa({
                            ...asa,
                            [`min${a}`]: checarMaximo(evt),
                          })
                        }
                        onBlur={() =>
                          asa[`min${a}`] === '' &&
                          setAsa({
                            ...asa,
                            [`min${a}`]: 0,
                          })
                        }
                      />
                    </td>
                    <td className="p-0 m-0">
                      <input
                        className="input has-text-centered is-static has-background-white is-small"
                        type="number"
                        min="0"
                        max="59"
                        value={asa[`seg${a}`]}
                        onChange={(evt) =>
                          setAsa({
                            ...asa,
                            [`seg${a}`]: checarMaximo(evt),
                          })
                        }
                        onBlur={() =>
                          asa[`seg${a}`] === '' &&
                          setAsa({
                            ...asa,
                            [`seg${a}`]: 0,
                          })
                        }
                      />
                    </td>
                    <td className="p-0 m-0">
                      <input
                        className="input has-text-centered is-static has-background-white is-small"
                        type="number"
                        min="0"
                        max="999"
                        value={asa[`mil${a}`]}
                        onChange={(evt) =>
                          setAsa({
                            ...asa,
                            [`mil${a}`]: checarMaximo(evt),
                          })
                        }
                        onBlur={() =>
                          asa[`mil${a}`] === '' &&
                          setAsa({
                            ...asa,
                            [`mil${a}`]: 0,
                          })
                        }
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default TabelaAjuste;
