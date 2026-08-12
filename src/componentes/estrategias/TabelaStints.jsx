import { useDB } from '../../contexts/DBContext';

const TabelaStints = ({
  pista,
  stint,
  fuel,
  estrategia,
  melhorEstrategia,
  setStint,
}) => {
  const { boosts, setBoosts } = useDB();

  const alterarVoltas = (num) => {
    if (isNaN(num)) return '';
    return num > 99 ? 99 : num;
  };

  const handleClick = () => {
    melhorEstrategia();
  };

  return (
    <div className="table-container">
      <span className="label is-small">
        Total de Voltas:{' '}
        {Object.values(stint).reduce(
          (accum, curr) => accum + parseInt(curr),
          0
        ) || pista.numVoltas}{' '}
        de {pista.numVoltas}
      </span>

      <button onClick={() => handleClick()} className="button is-small">
        Melhor estratégia
      </button>

      <table className="table mb-6 is-borderless has-background-light is-size-7">
        <thead>
          <tr className="has-text-centered">
            <th>Stint</th>
            <th>Voltas</th>
            <th>Seco</th>
            <th>Chuva</th>
            <th>Pneu</th>
            <th>Boosts</th>
          </tr>
        </thead>
        <tbody>
          {Object.values(stint).map((num, idx) => {
            const sobraPneu =
              (estrategia?.desgaste - pista.volta * (num || 1)) /
              estrategia?.desgaste;

            return (
              <tr key={idx} className="has-text-centered">
                <td>{idx + 1}°</td>
                <td className="p-0 m-0">
                  <input
                    className="input has-text-centered is-static has-background-white is-small"
                    value={num}
                    type="number"
                    min="1"
                    max="99"
                    onBlur={() =>
                      (num === '' || num === 0) &&
                      setStint({
                        ...stint,
                        [`stint${idx}`]: 1,
                      })
                    }
                    onChange={(evt) =>
                      setStint({
                        ...stint,
                        [`stint${idx}`]: alterarVoltas(
                          parseInt(evt.target.value)
                        ),
                      })
                    }
                  />
                </td>
                <td>
                  {Math.ceil(
                    fuel.consumoSeco() * pista.volta * (num || 1) + boosts[idx]
                  )}{' '}
                  lts
                </td>
                <td>
                  {Math.ceil(
                    fuel.consumoChuva() * pista.volta * (num || 1) + boosts[idx]
                  )}{' '}
                  lts
                </td>
                <td
                  className={`has-background-${
                    sobraPneu > 0.18
                      ? 'success'
                      : sobraPneu > 0.08
                      ? 'warning-dark'
                      : 'danger-dark'
                  } has-text-white`}
                >
                  {(sobraPneu * 100).toFixed(1)} %
                </td>
                <td className="p-0 m-0">
                  <div className="select">
                    <select
                      value={boosts[idx]}
                      onChange={(evt) =>
                        setBoosts((prev) => {
                          return prev.map((p, i) => {
                            if (idx === i) {
                              return parseInt(evt.target.value);
                            } else {
                              return parseInt(p);
                            }
                          });
                        })
                      }
                    >
                      <option value={0}>0</option>
                      <option value={2}>3</option>
                      <option value={4}>6</option>
                      <option value={6}>9</option>
                    </select>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default TabelaStints;
