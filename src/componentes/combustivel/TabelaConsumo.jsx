const TabelaConsumo = ({ pista, fuel }) => {
  return (
    <div className="table-container">
      <p className="label is-small">Combustível</p>
      <table className="table is-bordered has-background-light is-size-7">
        <thead>
          <tr className="has-text-centered">
            <th>Clima</th>
            <th>Por volta</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Seco </td>
            <td>
              {((fuel.consumoSeco() * pista.km) / pista.numVoltas).toFixed(4)}{' '}
              litros
            </td>
          </tr>
          <tr>
            <td>Chuva</td>
            <td>
              {((fuel.consumoChuva() * pista.km) / pista.numVoltas).toFixed(4)}{' '}
              litros
            </td>
          </tr>
          <tr>
            <th className="has-text-centered" colSpan="2">
              Máximo de Combustível
            </th>
          </tr>
          <tr>
            <td className="has-text-centered" colSpan="2">
              {fuel.consumoMax()} litros
            </td>
          </tr>
          <tr>
            <th className="has-text-centered" colSpan="2">
              Entrada/Saída do Pit
            </th>
          </tr>
          <tr>
            <td className="has-text-centered" colSpan="2">
              {pista.pits} s
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default TabelaConsumo;
