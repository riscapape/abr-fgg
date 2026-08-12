import checarMaximo from '../../helpers/checarMaximo';

const DadosCorrida = ({ temp, setTemp, temperatura }) => {
  return (
    <div className="table-container">
      <p className="label is-small">Temperatura e Clima</p>
      <table className="table is-bordered has-background-light is-size-7">
        <thead>
          <tr className="has-text-centered">
            <th>Q1</th>
            <th>Q2</th>
            <th>Corrida</th>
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
                value={temp.tempQ1}
                onChange={(evt) =>
                  setTemp({
                    ...temp,
                    tempQ1: checarMaximo(evt),
                  })
                }
                onBlur={() =>
                  temp.tempQ1 === '' &&
                  setTemp({
                    ...temp,
                    tempQ1: 0,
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
                value={temp.tempQ2}
                onChange={(evt) =>
                  setTemp({
                    ...temp,
                    tempQ2: checarMaximo(evt),
                  })
                }
                onBlur={() =>
                  temp.tempQ2 === '' &&
                  setTemp({
                    ...temp,
                    tempQ2: 0,
                  })
                }
              />
            </td>
            <td>{temperatura}</td>
          </tr>
          <tr className="has-text-centered">
            <td className="p-0 m-0">
              <div className="select">
                <select
                  className="no-border pr-5"
                  defaultValue={temp.climaQ1}
                  onChange={(evt) =>
                    setTemp({
                      ...temp,
                      climaQ1: evt.target.value,
                    })
                  }
                >
                  <option value="seco">Seco</option>
                  <option value="chuva">Chuva</option>
                </select>
              </div>
            </td>
            <td className="p-0 m-0">
              <div className="select">
                <select
                  className="no-border pr-5"
                  defaultValue={temp.climaQ2}
                  onChange={(evt) =>
                    setTemp({
                      ...temp,
                      climaQ2: evt.target.value,
                    })
                  }
                >
                  <option value="seco">Seco</option>
                  <option value="chuva">Chuva</option>
                </select>
              </div>
            </td>
            <td className="p-0 m-0">
              <div className="select">
                <select
                  className="no-border pr-5"
                  defaultValue={temp.climaCorrida}
                  onChange={(evt) =>
                    setTemp({
                      ...temp,
                      climaCorrida: evt.target.value,
                    })
                  }
                >
                  <option value="seco">Seco</option>
                  <option value="chuva">Chuva</option>
                </select>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default DadosCorrida;
