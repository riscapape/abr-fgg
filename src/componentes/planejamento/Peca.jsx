import { useEffect } from 'react';
import { useDB } from '../../contexts/DBContext';

const Peca = ({ corrida, setCorrida, carro, prefixo, teste, idx, total }) => {
  const acoes = [9, 8, 7, 6, 5, 4, 3, 2, 1, 0, -8, -7, -6, -5, -4, -3, -2, -1];

  const { plan } = useDB();

  const pre = prefixo.toLowerCase();

  const change = corrida.total[`${pre}Wear`] === corrida.carro[`${pre}Wear`];

  useEffect(() => {
    setCorrida((race) => {
      return {
        ...race,
        total: {
          ...race.total,
          [`${pre}Wear`]: change ? total + 1 : total,
          [`${pre}Lvl`]: race.carro[`${pre}Lvl`],
        },
      };
    });
  }, [setCorrida, total, pre, change]);

  const handleSelect = (lvl) => {
    plan.map((race, i) => {
      return (
        i > idx &&
        race.setCorrida({
          ...race.corrida,
          acao: { ...race.corrida.acao, [`${pre}`]: 0 },
        })
      );
    });
    if (lvl === 0) {
      setCorrida({
        ...corrida,
        carro: {
          ...corrida.carro,
          [`${pre}Lvl`]: carro[`${pre}Lvl`],
          [`${pre}Wear`]: carro[`${pre}Wear`],
        },
        total: {
          ...corrida.carro,
          [`${pre}Lvl`]: carro[`${pre}Lvl`],
          [`${pre}Wear`]: carro[`${pre}Wear`],
        },
        acao: { ...corrida.acao, [`${pre}`]: lvl },
      });
    } else if (lvl > 0) {
      setCorrida((race) => {
        const comprar = race.acao[`${pre}`] > 0;
        return {
          ...race,
          carro: {
            ...race.carro,
            [`${pre}Lvl`]: lvl,
            [`${pre}Wear`]: 0,
          },
          total: comprar
            ? {
                ...race.carro,
                [`${pre}Lvl`]: lvl,
              }
            : race.total,
          acao: { ...race.acao, [`${pre}`]: lvl },
        };
      });
    } else if (lvl < 0) {
      setCorrida({
        ...corrida,
        carro: {
          ...corrida.carro,
          [`${pre}Lvl`]: -lvl,
          [`${pre}Wear`]: teste.rebaixarPeca(
            carro[`${pre}Lvl`],
            lvl,
            carro[`${pre}Wear`]
          )[2],
        },
        total: {
          ...corrida.carro,
          [`${pre}Lvl`]: -lvl,
          [`${pre}Wear`]: teste.rebaixarPeca(
            carro[`${pre}Lvl`],
            lvl,
            carro[`${pre}Wear`]
          )[2],
        },
        acao: { ...corrida.acao, [`${pre}`]: lvl },
      });
    }
  };

  const filtro = acoes.filter(
    (a) => a <= carro[`${pre}Lvl`] + 1 && a > -carro[`${pre}Lvl`]
  );

  return (
    <>
      <td className="p-0 m-0">
        <div className="select is-small">
          <select
            value={corrida.acao[`${pre}`]}
            onChange={(evt) => {
              handleSelect(parseInt(evt.target.value));
            }}
          >
            {filtro.map((a) => {
              return (
                <option key={a} value={a}>
                  {a === 0
                    ? `= ${carro[`${pre}Lvl`]}(${carro[`${pre}Wear`]}%)`
                    : a > 0
                    ? `$ ${teste.pecaNova(pre, a)[1]}(0%)`
                    : `R ${
                        teste.rebaixarPeca(
                          carro[`${pre}Lvl`],
                          a,
                          carro[`${pre}Wear`]
                        )[1]
                      }(${
                        teste.rebaixarPeca(
                          carro[`${pre}Lvl`],
                          a,
                          carro[`${pre}Wear`]
                        )[2]
                      }%)`}
                </option>
              );
            })}
          </select>
        </div>
      </td>
      <td>
        <strong className={`${total > 90 ? 'has-text-danger-dark' : ''}`}>
          {total}%
        </strong>
      </td>
    </>
  );
};

export default Peca;
