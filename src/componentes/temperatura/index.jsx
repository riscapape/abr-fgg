import InputTemperaturas from './InputTemperaturas';

const TemperaturaMedia = ({ tempCorrida, setTempCorrida }) => {
  const media3Q =
    ((tempCorrida.p1Min + tempCorrida.p1Max) / 2 +
      (tempCorrida.p2Min + tempCorrida.p2Max) / 2 +
      (tempCorrida.p3Min + tempCorrida.p3Max) / 2) /
    3;

  const media4Q =
    ((tempCorrida.p1Min + tempCorrida.p1Max) / 2 +
      (tempCorrida.p2Min + tempCorrida.p2Max) / 2 +
      (tempCorrida.p3Min + tempCorrida.p3Max) / 2 +
      (tempCorrida.p4Min + tempCorrida.p4Max) / 2) /
    4;

  return (
    <div className="column is-narrow">
      <div className="table-container">
        <p className="label is-small">Temperaturas da Corrida</p>
        <table className="table is-bordered has-text-centered has-background-light is-size-7">
          <thead>
            <tr>
              <th colSpan="2">Início - 0h30m</th>
              <th colSpan="2">0h30m - 1h</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th>Min</th>
              <th>Max</th>
              <th>Min</th>
              <th>Max</th>
            </tr>
            <tr>
              <td className="p-0 m-0">
                <InputTemperaturas
                  state={tempCorrida}
                  setState={setTempCorrida}
                  max={50}
                  atributo="p1Min"
                />
              </td>
              <td className="p-0 m-0">
                <InputTemperaturas
                  state={tempCorrida}
                  setState={setTempCorrida}
                  max={50}
                  atributo="p1Max"
                />
              </td>
              <td className="p-0 m-0">
                <InputTemperaturas
                  state={tempCorrida}
                  setState={setTempCorrida}
                  max={50}
                  atributo="p2Min"
                />
              </td>
              <td className="p-0 m-0">
                <InputTemperaturas
                  state={tempCorrida}
                  setState={setTempCorrida}
                  max={50}
                  atributo="p2Max"
                />
              </td>
            </tr>
            <tr>
              <th colSpan="2">1h - 1h30m</th>
              <th colSpan="2">1h30m - 2h</th>
            </tr>
            <tr>
              <th>Min</th>
              <th>Max</th>
              <th>Min</th>
              <th>Max</th>
            </tr>
            <tr>
              <td className="p-0 m-0">
                <InputTemperaturas
                  state={tempCorrida}
                  setState={setTempCorrida}
                  max={50}
                  atributo="p3Min"
                />
              </td>
              <td className="p-0 m-0">
                <InputTemperaturas
                  state={tempCorrida}
                  setState={setTempCorrida}
                  max={50}
                  atributo="p3Max"
                />
              </td>
              <td className="p-0 m-0">
                <InputTemperaturas
                  state={tempCorrida}
                  setState={setTempCorrida}
                  max={50}
                  atributo="p4Min"
                />
              </td>
              <td className="p-0 m-0">
                <InputTemperaturas
                  state={tempCorrida}
                  setState={setTempCorrida}
                  max={50}
                  atributo="p4Max"
                />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="table-container">
        <p className="label is-small">Temperatura Média da Corrida</p>
        <table className="table is-bordered has-text-centered has-background-light is-size-7">
          <thead>
            <tr>
              <th>Até 1h30m</th>
              <th>Até 2h00m</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{media3Q.toFixed(2)}°C</td>
              <td>{media4Q.toFixed(2)}°C</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TemperaturaMedia;
