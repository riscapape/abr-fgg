import { useEffect, useState } from 'react';
import Setup from '../../formulas/setup';
import InputNumberInt from '../../helpers/InputNumberInt';

const SetupTabela = ({
  pista,
  piloto,
  carro,
  titulo,
  wing,
  editavel,
  temp,
  climaDB,
  setAsa,
}) => {
  const [clima, setClima] = useState('seco');
  const [temperatura, setTemperatura] = useState(0);

  const setup = new Setup(pista, temp, climaDB, piloto, carro);

  useEffect(() => {
    if (setAsa) setAsa(setup.calcularAsas());
  });

  const asaD = setup.calcularAsas() + wing;
  const asaT = setup.calcularAsas() - wing;

  return (
    <div className="table-container">
      <p className="label is-small">{titulo}</p>
      <table className="table is-bordered has-text-centered has-background-light is-size-7">
        <thead>
          <tr>
            <th>Temp.</th>
            <th>Clima</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            {editavel ? (
              <td className="p-0 m-0">
                <InputNumberInt
                  state={temperatura}
                  setState={setTemperatura}
                  max={50}
                />{' '}
              </td>
            ) : (
              <td>{temp}°C</td>
            )}
            {editavel ? (
              <td className="p-0 m-0">
                <div className="select">
                  <select
                    className="no-border"
                    defaultValue={clima}
                    onChange={(evt) => setClima(evt.target.value)}
                  >
                    <option value="seco">Seco</option>
                    <option value="chuva">Chuva</option>
                  </select>
                </div>
              </td>
            ) : (
              <td>{climaDB}</td>
            )}
          </tr>
          <tr>
            <th>Peça</th>
            <th>Ajuste</th>
          </tr>

          <tr>
            <td>Asa Diant.</td>
            <td>
              {asaD > 999
                ? 999
                : asaD < 0
                ? 0
                : asaT <= 0
                ? 0 + 2 * wing
                : asaT >= 999
                ? 999 + 2 * wing
                : asaD}
            </td>
          </tr>
          <tr>
            <td>Asa Tras. </td>
            <td>
              {asaT > 999
                ? 999
                : asaT < 0
                ? 0
                : asaD >= 999
                ? 999 - 2 * wing
                : asaD <= 0
                ? 0 - 2 * wing
                : asaT}
            </td>
          </tr>
          <tr>
            <td>Motor </td>
            <td>{setup.calcularMotor()}</td>
          </tr>
          <tr>
            <td>Freios </td>
            <td>{setup.calcularFreios()}</td>
          </tr>
          <tr>
            <td>Câmbio </td>
            <td>{setup.calcularCambio()}</td>
          </tr>
          <tr>
            <td>Suspensão </td>
            <td>{setup.calcularSuspensao()}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default SetupTabela;
