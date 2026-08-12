import TabelaDesgaste from './TabelaDesgaste';
import pistas from '../../dados/pistas.json';
import Calculo from './../../formulas/desgaste';
import { useDB } from '../../contexts/DBContext';
import checarMaximo from '../../helpers/checarMaximo';
import Select from '../../helpers/Select';
import InputNumberInt from '../../helpers/InputNumberInt';
import calcularPHA from '../../formulas/pha';
import CalculoPlan from '../../formulas/planejamento';
import car from '../../dados/carro.json';
import formatNumber from '../../formulas/formatNumber';

const Desgaste = () => {
  const { pista, setPista, corridas } = useDB();
  const { pistaTeste, voltasTeste, setVoltasTeste } = useDB();
  const { risco, setRisco } = useDB();
  const { carro, setCarro, carroSimulado, setCarroSimulado } = useDB();
  const { piloto, phaTestes } = useDB();

  const phaCarro = calcularPHA(carro);
  const phaSim = calcularPHA(carroSimulado);

  const desgaste = new Calculo(pista, piloto, carroSimulado);
  const desgasteTestes = new Calculo(pistaTeste, piloto, carroSimulado);

  const teste = new CalculoPlan();

  const testes = (sufixo) => {
    const total = Object.values(voltasTeste)
      .map((num) => {
        return Math.ceil(desgasteTestes.desgastePecaTestes(sufixo) * num);
      })
      .reduce((accum, curr) => accum + curr, 0);
    return total;
  };

  const pecas = [
    'Cha',
    'Mot',
    'Asd',
    'Ast',
    'Ass',
    'Lat',
    'Rad',
    'Cam',
    'Fre',
    'Sus',
    'Ele',
  ];

  const calCularTotal = () => {
    let total = 0;

    pecas.map((peca) => {
      return (total += carroSimulado[`${peca.toLowerCase()}GastoPeca`]);
    });

    return total;
  };
  const redefinirValores = () => {
    setCarroSimulado(car);
    setVoltasTeste({
      s1: 0,
      s2: 0,
      s3: 0,
      s4: 0,
      s5: 0,
      s6: 0,
      s7: 0,
      s8: 0,
      s9: 0,
      s10: 0,
    });
  };

  const desgastePecas = () => {
    let precoDesg = 0;
    pecas.map((peca) => {
      const total =
        desgaste.desgastePeca(peca, risco) +
        carroSimulado[`${peca.toLowerCase()}Wear`] +
        testes(peca);

      const gastoDesgaste = Math.round(
        (teste.pecaNova(
          peca.toLowerCase(),
          carroSimulado[`${peca.toLowerCase()}Lvl`]
        )[2] *
          ((total > 100 ? 100 : total) -
            carroSimulado[`${peca.toLowerCase()}Wear`])) /
          100
      );
      return (precoDesg += gastoDesgaste);
    });

    return precoDesg;
  };

  return (
    <div className="container pt-4 is-fluid has-background-light">
      <div className="columns is-multiline is-mobile is-centered">
        <div className="column is-narrow">
          <Select
            state={pista}
            setState={setPista}
            label="Pista"
            data={corridas}
          />
        </div>
        <div className="column is-narrow">
          <Select
            state={pistaTeste}
            setState={() => {}}
            label="Pista de Testes"
            data={pistas}
          />
        </div>
        <div className="column is-narrow">
          <InputNumberInt
            state={risco}
            setState={setRisco}
            max={100}
            label="Risco CT"
          />
        </div>
        <div className="column is-narrow">
          <div className="table-container">
            <table className="table is-borderless has-background-light is-size-7">
              <tbody>
                <tr>
                  <th>P</th>
                  <td>{Math.round(phaCarro.p + phaTestes.p)}</td>
                  <td
                    className={`${
                      Math.round(phaSim.p + phaTestes.p) >=
                      Math.round(phaCarro.p) + phaTestes.p
                        ? 'has-text-success'
                        : 'has-text-danger'
                    }`}
                  >
                    {Math.round(phaSim.p + phaTestes.p) -
                      Math.round(phaCarro.p + phaTestes.p)}
                  </td>
                  <td
                    className={`${
                      Math.round(phaSim.p + phaTestes.p) >=
                      Math.round(phaCarro.p + phaTestes.p)
                        ? 'has-text-success'
                        : 'has-text-danger'
                    }`}
                  >
                    {Math.round(phaSim.p + phaTestes.p)}
                  </td>
                </tr>
                <tr>
                  <th>H</th>
                  <td>{Math.round(phaCarro.h + phaTestes.h)}</td>
                  <td
                    className={`${
                      Math.round(phaSim.h + phaTestes.h) >=
                      Math.round(phaCarro.h + phaTestes.h)
                        ? 'has-text-success'
                        : 'has-text-danger'
                    }`}
                  >
                    {Math.round(phaSim.h + phaTestes.h) -
                      Math.round(phaCarro.h + phaTestes.h)}
                  </td>
                  <td
                    className={`${
                      Math.round(phaSim.h + phaTestes.h) >=
                      Math.round(phaCarro.h + phaTestes.h)
                        ? 'has-text-success'
                        : 'has-text-danger'
                    }`}
                  >
                    {Math.round(phaSim.h + phaTestes.h)}
                  </td>
                </tr>
                <tr>
                  <th>A</th>
                  <td>{Math.round(phaCarro.a + phaTestes.a)}</td>
                  <td
                    className={`${
                      Math.round(phaSim.a + phaTestes.a) >=
                      Math.round(phaCarro.a + phaTestes.a)
                        ? 'has-text-success'
                        : 'has-text-danger'
                    }`}
                  >
                    {Math.round(phaSim.a + phaTestes.a) -
                      Math.round(phaCarro.a + phaTestes.a)}
                  </td>
                  <td
                    className={`${
                      Math.round(phaSim.a + phaTestes.a) >=
                      Math.round(phaCarro.a + phaTestes.a)
                        ? 'has-text-success'
                        : 'has-text-danger'
                    }`}
                  >
                    {Math.round(phaSim.a + phaTestes.a)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <div className="columns is-multiline is-mobile is-centered">
        <div className="column is-narrow">
          <div className="table-container">
            <p className="label is-small">Stints e voltas de testes</p>
            <table className="table is-bordered has-background-light is-size-7">
              <thead>
                <tr className="has-text-centered">
                  <th>Stint</th>
                  <th>Voltas</th>
                  <th>Stint</th>
                  <th>Voltas</th>
                </tr>
              </thead>
              <tbody>
                {Object.values(voltasTeste).map((volta, idx) => {
                  if (idx >= 5) return false;
                  return (
                    <tr key={idx * 2 + 1}>
                      <td>{idx * 2 + 1}° stint</td>
                      <td className="p-0 m-0">
                        <input
                          className="input has-text-centered is-static has-background-white is-small"
                          type="number"
                          min="0"
                          max="50"
                          value={voltasTeste[`s${idx * 2 + 1}`]}
                          onChange={(evt) =>
                            setVoltasTeste({
                              ...voltasTeste,
                              [`s${idx * 2 + 1}`]: checarMaximo(evt),
                            })
                          }
                          onBlur={() =>
                            voltasTeste[`s${idx * 2 + 1}`] === '' &&
                            setVoltasTeste({
                              ...voltasTeste,
                              [`s${idx * 2 + 1}`]: 0,
                            })
                          }
                        />
                      </td>
                      <td>{idx * 2 + 2}° stint</td>
                      <td className="p-0 m-0">
                        <input
                          className="input has-text-centered is-static has-background-white is-small"
                          type="number"
                          min="0"
                          max="50"
                          value={voltasTeste[`s${idx * 2 + 2}`]}
                          onChange={(evt) =>
                            setVoltasTeste({
                              ...voltasTeste,
                              [`s${idx * 2 + 2}`]: checarMaximo(evt),
                            })
                          }
                          onBlur={() =>
                            voltasTeste[`s${idx * 2 + 2}`] === '' &&
                            setVoltasTeste({
                              ...voltasTeste,
                              [`s${idx * 2 + 2}`]: 0,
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
          <div className="column is-centered">
            <button
              className="button is-link is-fullwidth"
              onClick={() => redefinirValores()}
            >
              Redefinir Valores
            </button>
          </div>
        </div>

        <div className="column table-container is-narrow">
          <p className="label is-small">Carro</p>
          <table className="table is-bordered has-background-light is-size-7">
            <thead>
              <tr className="has-text-centered">
                <th>Peça</th>
                <th>Nível</th>
                <th>%</th>
                <th>Simulação da ação</th>
                <th>Pista</th>
                <th>Teste</th>
                <th>Total</th>
                <th>$ Peças</th>
                <th>$ Desgastes</th>
              </tr>
            </thead>
            <tbody>
              {pecas.map((peca) => {
                return (
                  <TabelaDesgaste
                    key={peca}
                    abrev={peca}
                    carro={carro}
                    setCarro={setCarro}
                    desgaste={desgaste.desgastePeca(peca, risco)}
                    testes={testes(peca)}
                    carroSim={carroSimulado}
                    setCarroSim={setCarroSimulado}
                    total={
                      desgaste.desgastePeca(peca, risco) +
                      (carroSimulado[`${peca.toLowerCase()}Wear`] || 0) +
                      testes(peca)
                    }
                    teste={teste}
                  />
                );
              })}
              <tr>
                <td className="is-borderless"></td>
                <td className="is-borderless"></td>
                <td className="is-borderless"></td>
                <td className="is-borderless"></td>
                <td className="is-borderless"></td>
                <td className="is-borderless"></td>
                <td className="is-borderless">
                  <strong>Total</strong>
                </td>
                <td className="has-text-centered">{`$${formatNumber(
                  calCularTotal()
                )}`}</td>
                <td className="has-text-centered">{`$${formatNumber(
                  desgastePecas()
                )}`}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Desgaste;
