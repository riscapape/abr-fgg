import { useEffect } from "react";
import formatNumber from "../../formulas/formatNumber";

import CarroColuna from "../../helpers/CarroColuna";

const TabelaDesgaste = ({
  nome,
  abrev,
  carro,
  setCarro,
  desgaste,
  testes,
  editavel,
  carroSim,
  setCarroSim,
  total,
  teste,
}) => {
  const pre = abrev.toLowerCase();

  const gastoPeca =
    carroSim[`${pre}Acao`] > 0
      ? teste.pecaNova(pre, carroSim[`${pre}Acao`])[2]
      : 0;

  const gastoDesgaste = Math.round(
    (teste.pecaNova(pre, carroSim[`${pre}Lvl`])[2] *
      ((total > 100 ? 100 : total) - carroSim[`${pre}Wear`])) /
      100
  );

  useEffect(() => {
    if (carroSim[`${pre}Acao`] === undefined) {
      setCarroSim((prev) => {
        return {
          ...prev,
          [`${pre}Lvl`]: carro[`${pre}Lvl`],
          [`${pre}Wear`]: carro[`${pre}Wear`],
          [`${pre}Acao`]: 0,
          [`${pre}GastoPeca`]: gastoPeca,
          [`${pre}GastoDesgaste`]: "teste",
        };
      });
    } else if (carroSim[`${pre}GastoDesgaste`] === "teste") {
      setCarroSim({
        ...carroSim,
        [`${pre}GastoDesgaste`]: gastoDesgaste,
      });
    }
  });

  const acoes = [9, 8, 7, 6, 5, 4, 3, 2, 1, 0, -8, -7, -6, -5, -4, -3, -2, -1];

  const filtro = acoes.filter(
    (a) => a <= carro[`${pre}Lvl`] + 1 && a > -carro[`${pre}Lvl`]
  );

  const handleSelect = (lvl) => {
    if (lvl === 0) {
      setCarroSim((prev) => {
        return {
          ...prev,
          [`${pre}Lvl`]: carro[`${pre}Lvl`],
          [`${pre}Wear`]: carro[`${pre}Wear`],
          [`${pre}Acao`]: lvl,
          [`${pre}GastoPeca`]: 0,
        };
      });
    } else if (lvl > 0) {
      setCarroSim({
        ...carroSim,
        [`${pre}Lvl`]: lvl,
        [`${pre}Wear`]: 0,
        [`${pre}Acao`]: lvl,
        [`${pre}GastoPeca`]: teste.pecaNova(pre, lvl)[2],
      });
    } else if (lvl < 0) {
      setCarroSim({
        ...carroSim,
        [`${pre}Lvl`]: -lvl,
        [`${pre}Wear`]: teste.rebaixarPeca(
          carro[`${pre}Lvl`],
          lvl,
          carro[`${pre}Wear`]
        )[2],
        [`${pre}Acao`]: lvl,
        [`${pre}GastoPeca`]: 0,
      });
    }
  };

  return (
    <CarroColuna
      nome={abrev}
      pre={pre}
      carro={carro}
      setCarro={setCarro}
      desgaste={true}
      editavel={editavel}
    >
      <td className="p-0 m-0">
        <div className="select is-small">
          <select
            value={carroSim[`${pre}Acao`] || 0}
            onChange={(evt) => {
              handleSelect(parseInt(evt.target.value));
            }}
          >
            {filtro.map((a) => {
              return (
                <option key={a} value={a}>
                  {a === 0
                    ? "Não substituir"
                    : a > 0
                    ? teste.pecaNova(pre, a)[0]
                    : teste.rebaixarPeca(
                        carro[`${pre}Lvl`],
                        a,
                        carro[`${pre}Wear`]
                      )[0]}
                </option>
              );
            })}
          </select>
        </div>
      </td>
      <td className="has-text-centered">{desgaste}%</td>
      <td className="has-text-centered">{testes}%</td>
      <td
        className={`has-text-centered ${total >= 90 && "has-text-danger-dark"}`}
      >
        {total}%
      </td>
      <td className="has-text-centered">{`$${formatNumber(gastoPeca)}`}</td>
      <td className="has-text-centered">{`$${formatNumber(gastoDesgaste)}`}</td>
    </CarroColuna>
  );
};

export default TabelaDesgaste;
