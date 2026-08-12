const TabelaEstrategia = ({ estrategias }) => {
  const estrategiasValidas = estrategias
    .filter((estrategia) => estrategia.valida && estrategia.pneu !== 'chuva')
    .sort((a, b) => a.perda - b.perda);

  return (
    <div className="table-container">
      <p className="label is-small">Melhores estratégias</p>
      <table className="table is-bordered has-background-light is-size-7">
        <thead>
          <tr className="has-text-centered">
            <th>#</th>
            <th>Estratégia</th>
            <th>Tempo</th>
            <th>% Pneu</th>
          </tr>
        </thead>
        <tbody>
          {estrategiasValidas.map((estrategia, idx) => {
            if (idx > 9) return true;
            return (
              <tr key={estrategia.id}>
                <td>{idx + 1}</td>
                <td>{estrategia.nome}</td>
                <td>
                  {idx === 0 ? '' : '+ '}
                  {(estrategia.perda - estrategiasValidas[0].perda).toFixed(
                    1
                  )}{' '}
                  s
                </td>
                <td
                  className={`has-background-${
                    estrategia.sobraPneu > 0.18
                      ? 'success'
                      : estrategia.sobraPneu > 0.08
                      ? 'warning-dark'
                      : 'danger-dark'
                  } has-text-white`}
                >
                  {(estrategia.sobraPneu * 100).toFixed(1)} %
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default TabelaEstrategia;
