import checarMaximo from '../../helpers/checarMaximo';
import Calculo from '../../formulas/planejamento';
import { useDB } from '../../contexts/DBContext';
import Desgaste from '../../formulas/desgaste';
import Peca from './Peca';
import { Fragment, useCallback, useEffect, useMemo } from 'react';
import formatNumber from '../../formulas/formatNumber';

const Corrida = ({ pista, corrida, setCorrida, idx, anterior }) => {
  const { piloto, pistaTeste } = useDB();

  const desgaste = new Desgaste(pista, piloto, corrida.carro);
  const desgasteTeste = new Desgaste(pistaTeste, piloto, corrida.carro);

  const teste = useMemo(() => new Calculo(), []);

  const pecas = useMemo(
    () => [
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
    ],
    []
  );
  const calcularGastos = useCallback(() => {
    let acoes = 0;
    pecas.map((peca) => {
      const acao = corrida.acao[`${peca.toLowerCase()}`];
      if (acao > 0) {
        acoes += teste.pecaNova(peca.toLowerCase(), acao)[2];
      }
      return acoes;
    });

    return corrida.testes > 0 ? acoes + 1000000 : acoes;
  }, [corrida.acao, corrida.testes, pecas, teste]);

  useEffect(() => {
    setCorrida((race) => {
      return { ...race, gastoTotal: calcularGastos() };
    });
  }, [calcularGastos, setCorrida]);

  useEffect(() => {
    const getData = () => {
      setCorrida((race) => {
        return {
          ...race,
          carro: anterior,
          total: anterior,
          gastoTestes: false,
        };
      });
      if (parseInt(corrida.testes) > 0) {
        return setCorrida((race) => {
          return { ...race, gastoTestes: true };
        });
      }
    };
    getData();
  }, [setCorrida, anterior, corrida.testes]);

  return (
    <tr>
      <td>${formatNumber(calcularGastos())}</td>
      <td>{pista.nome}</td>
      <td className="p-0 m-0">
        <form
          onSubmit={(evt) => {
            evt.preventDefault();
            const teste = {};
            teste.target = evt.target.children[0];

            setCorrida({
              ...corrida,
              risco: checarMaximo(teste),
            });
          }}
        >
          <input
            className="input is-static has-text-centered mr-0 has-background-white is-small no-spin"
            type="number"
            min="0"
            max="100"
            defaultValue={corrida.risco || 0}
            onBlur={(evt) =>
              setCorrida({
                ...corrida,
                risco: checarMaximo(evt),
              })
            }
          />
        </form>
      </td>
      <td className="p-0 m-0">
        <form
          onSubmit={(evt) => {
            evt.preventDefault();
            const teste = {};
            teste.target = evt.target.children[0];
            setCorrida({
              ...corrida,
              testes: checarMaximo(teste),
            });
          }}
        >
          <input
            className="input is-static has-text-centered mr-0 has-background-white is-small no-spin"
            type="number"
            min="0"
            max="100"
            defaultValue={corrida.testes || 0}
            onBlur={(evt) => {
              setCorrida({
                ...corrida,
                testes: checarMaximo(evt),
              });
            }}
          />
        </form>
      </td>
      {pecas.map((peca) => {
        const total =
          desgaste.desgastePeca(peca, corrida.risco) +
          Math.ceil(desgasteTeste.desgastePecaTestes(peca) * corrida.testes) +
          corrida.carro[`${peca.toLowerCase()}Wear`];

        return (
          <Fragment key={peca}>
            <Peca
              idx={idx}
              prefixo={peca}
              carro={anterior}
              corrida={corrida}
              setCorrida={setCorrida}
              teste={teste}
              total={total}
              anterior={anterior}
            />
          </Fragment>
        );
      })}
    </tr>
  );
};

export default Corrida;
