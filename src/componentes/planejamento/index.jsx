import React from 'react';
import { useDB } from '../../contexts/DBContext';
import Corrida from './Corrida';
import temporada from '../../dados/temporada.json';
import formatNumber from '../../formulas/formatNumber';
import calcularPHA from '../../formulas/pha';
import maiorPHA from '../../formulas/maiorPHA';

const Planejamento = React.memo(() => {
  const { corridas, plan, carro, pista, phaTestes } = useDB();

  const pistaIdx = temporada.indexOf(pista.nome);

  const calcularTotal = () => {
    let total = 0;
    plan.map((p) => {
      return (total += p.corrida.gastoTotal || 0);
    });

    return total;
  };

  return (
    <div className="container is-fluid pt-4 has-background-light">
      <div className="columns is-multiline is-mobile is-centered">
        <div className="column is-narrow table-container">
          <p className="label is-small">Planejamento da temporada</p>
          <table className="table is-bordered has-text-centered has-background-light is-size-7">
            <thead>
              <tr>
                <th rowSpan="2">Gastos</th>
                <th rowSpan="2">Corrida</th>
                <th rowSpan="2">Risco</th>
                <th rowSpan="2">Teste</th>
                <th colSpan="2">Chassis</th>
                <th colSpan="2">Motor</th>
                <th colSpan="2">Asa Diant.</th>
                <th colSpan="2">Asa Tras.</th>
                <th colSpan="2">Assoalho</th>
                <th colSpan="2">Laterais</th>
                <th colSpan="2">Radiador</th>
                <th colSpan="2">Câmbio</th>
                <th colSpan="2">Freios</th>
                <th colSpan="2">Suspensão</th>
                <th colSpan="2">Eletrônicos</th>
              </tr>
              <tr>
                <th>Ação</th>
                <th>Fim</th>
                <th>Ação</th>
                <th>Fim</th>
                <th>Ação</th>
                <th>Fim</th>
                <th>Ação</th>
                <th>Fim</th>
                <th>Ação</th>
                <th>Fim</th>
                <th>Ação</th>
                <th>Fim</th>
                <th>Ação</th>
                <th>Fim</th>
                <th>Ação</th>
                <th>Fim</th>
                <th>Ação</th>
                <th>Fim</th>
                <th>Ação</th>
                <th>Fim</th>
                <th>Ação</th>
                <th>Fim</th>
              </tr>
            </thead>
            <tbody>
              {corridas.slice(pistaIdx).map((__, idx) => {
                return (
                  <Corrida
                    key={pistaIdx + idx}
                    idx={pistaIdx + idx}
                    pista={corridas[pistaIdx + idx]}
                    anterior={
                      idx === 0 ? carro : plan[pistaIdx + idx - 1].corrida.total
                    }
                    corrida={plan[pistaIdx + idx].corrida}
                    setCorrida={plan[pistaIdx + idx].setCorrida}
                  />
                );
              })}
              {/* <Corrida
                idx={0}
                pista={corridas[0]}
                corrida={plan[0].corrida}
                anterior={carro}
                setCorrida={plan[0].setCorrida}
              />
              <Corrida
                idx={1}
                pista={corridas[1]}
                anterior={plan[0].corrida.total}
                corrida={plan[1].corrida}
                setCorrida={plan[1].setCorrida}
              />
              <Corrida
                idx={2}
                pista={corridas[2]}
                anterior={plan[1].corrida.total}
                corrida={plan[2].corrida}
                setCorrida={plan[2].setCorrida}
              /> */}
              <tr>
                <th>Total</th>
              </tr>
              <tr>
                <td>${formatNumber(calcularTotal())}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="column table-container">
          <p className="label is-small">Comparação de PHA de Pista/Carro</p>
          <table className="table is-bordered has-text-centered has-background-light is-size-7">
            <thead>
              <tr>
                <th rowSpan="2">Corrida</th>
                <th colSpan="3">Pista</th>
                <th colSpan="3">Carro</th>
              </tr>
              <tr>
                <th>P</th>
                <th>H</th>
                <th>A</th>
                <th>P</th>
                <th>H</th>
                <th>A</th>
              </tr>
            </thead>
            <tbody>
              {corridas.slice(pistaIdx).map((corrida, idx) => {
                const carroPHA = calcularPHA(
                  plan[pistaIdx + idx].corrida.carro
                );
                const { p, h, a } = carroPHA;
                return (
                  <tr key={idx}>
                    <td>{corrida.nome}</td>
                    <td
                      className={`has-text-${
                        maiorPHA(corrida) === 'P'
                          ? 'danger-dark has-text-weight-bold'
                          : 'black'
                      }`}
                    >
                      {corrida.potencia}{' '}
                    </td>

                    <td
                      className={`has-text-${
                        maiorPHA(corrida) === 'H'
                          ? 'danger-dark has-text-weight-bold'
                          : 'black'
                      }`}
                    >
                      {corrida.dirigibilidade}
                    </td>
                    <td
                      className={`has-text-${
                        maiorPHA(corrida) === 'A'
                          ? 'danger-dark has-text-weight-bold'
                          : 'black'
                      }`}
                    >
                      {corrida.aceleracao}
                    </td>
                    <td
                      className={`has-text-${
                        p > h && p > a
                          ? 'danger-dark has-text-weight-bold'
                          : 'black'
                      }`}
                    >
                      {Math.round(p + phaTestes.p)}
                    </td>
                    <td
                      className={`has-text-${
                        h > p && h > a
                          ? 'danger-dark has-text-weight-bold'
                          : 'black'
                      }`}
                    >
                      {Math.round(h + phaTestes.h)}
                    </td>
                    <td
                      className={`has-text-${
                        a > p && a > h
                          ? 'danger-dark has-text-weight-bold'
                          : 'black'
                      }`}
                    >
                      {Math.round(a + phaTestes.a)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
});

export default Planejamento;
