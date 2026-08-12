import { useEffect, useMemo } from 'react';
import TabelaStints from './TabelaStints';
import { useDB } from '../../contexts/DBContext';

const TabelaEditarEstrategia = ({ estrategias, pista, fuel }) => {
  const {
    pits,
    setPits,
    composto,
    setComposto,
    stint,
    setStint,
    estrategia,
    setEstrategia,
  } = useDB();

  const melhorEstrategia = estrategias
    .filter((estrategia) => estrategia.valida && estrategia.pneu !== 'chuva')
    .sort((a, b) => a.perda - b.perda)[0];

  useEffect(() => {
    if (composto === '' && estrategias.length) {
      setPits(melhorEstrategia.pits);
      setComposto(melhorEstrategia.pneu);
    }
  }, [melhorEstrategia, setComposto, setPits, composto, estrategias.length]);

  const handleClick = () => {
    setPits(melhorEstrategia.pits);
    setComposto(melhorEstrategia.pneu);
  };

  const numPits = useMemo(() => [0, 1, 2, 3, 4, 5, 6, 7], []);
  const compostos = ['supermacio', 'macio', 'medio', 'duro', 'chuva'];

  const voltas = Math.floor(pista.numVoltas / (parseInt(pits) + 1));
  let resto = pista.numVoltas % (parseInt(pits) + 1);

  useEffect(() => {
    setStint({});
    numPits.map((num) => {
      if (resto > 0) {
        resto--;
        return (
          num <= pits &&
          setStint((s) => {
            return { ...s, [`stint${num}`]: voltas + 1 };
          })
        );
      }
      return (
        num <= pits &&
        setStint((s) => {
          return { ...s, [`stint${num}`]: voltas };
        })
      );
    });
  }, [numPits, resto, voltas, pits, setStint]);

  useEffect(() => {
    setEstrategia(
      estrategias.filter(
        (e) => e.pneu === composto && e.pits === parseInt(pits)
      )[0]
    );
  }, [estrategias, composto, pits, setEstrategia, estrategia]);

  return (
    <>
      <div className="table-container">
        <p className="label is-small">Monte sua estratégia</p>
        <table className="table is-borderless has-background-light is-size-7">
          <thead>
            <tr>
              <th className="has-background-light">Pits</th>
              <td className="p-0 m-0">
                <div className="select">
                  <select
                    value={pits}
                    onChange={(evt) => {
                      setPits(evt.target.value);
                    }}
                  >
                    {numPits.map((option) => {
                      return (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      );
                    })}
                  </select>
                </div>
              </td>
              <th className="has-background-light">Composto</th>
              <td className="p-0 m-0">
                <div className="select">
                  <select
                    value={composto}
                    onChange={(evt) => setComposto(evt.target.value)}
                  >
                    {compostos.map((composto) => {
                      return (
                        <option key={composto} value={composto}>
                          {composto}
                        </option>
                      );
                    })}
                  </select>
                </div>
              </td>
            </tr>
          </thead>
        </table>
      </div>
      <TabelaStints
        pista={pista}
        stint={stint}
        setStint={setStint}
        fuel={fuel}
        estrategia={estrategia}
        melhorEstrategia={handleClick}
      />
    </>
  );
};

export default TabelaEditarEstrategia;
