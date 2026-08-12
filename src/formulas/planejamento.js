import formatNumber from "./formatNumber";

class Planejamento {
  pecaNova = (pre, lvl) => {
    const precoBase = {
      cha: 1292539,
      mot: 3311737,
      asd: 1551354,
      ast: 1504126,
      ass: 510128,
      lat: 459831,
      rad: 454545,
      cam: 3098104,
      fre: 697674,
      sus: 1181545,
      ele: 938416,
    };

    const LVL_COEF = 1.2385;

    const preco = Math.round(precoBase[pre] * LVL_COEF ** (lvl - 1));

    return (
      lvl > 0 && [
        `Substituir pelo nível ${lvl} ($${formatNumber(preco)})`,
        lvl,
        preco,
        formatNumber(preco),
      ]
    );
  };

  rebaixarPeca = (lvlAtual, lvl, wear) => {
    if (wear > 100) wear = 100;

    const novoWear = Math.floor(
      lvl < 0 && 1 - (lvl + lvlAtual) * 0.15 > 0
        ? wear * (1 - (lvl + lvlAtual) * 0.15)
        : 0
    );

    return (
      lvl < 0 && [
        `Rebaixar para o nível ${Math.abs(lvl)} (Desg: ${novoWear}%)`,
        Math.abs(lvl),
        novoWear,
      ]
    );
  };
}

export default Planejamento;
