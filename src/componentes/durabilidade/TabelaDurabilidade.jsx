const TabelaDurabilidade = ({ durabilidade, risco, volta }) => {
  return (
    <div className="table-container">
      <p className="label is-small">Durabilidade</p>
      <table className="table is-bordered has-background-light is-size-7">
        <thead>
          <tr className="has-text-centered">
            <th>Pneu</th>
            <th>Desgaste</th>
            <th>Voltas</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Supermacio</td>
            <td className="has-text-centered">
              {durabilidade.desgasteSupermacios(risco).toFixed(3)} km
            </td>
            <td className="has-text-centered">
              {parseInt(durabilidade.desgasteSupermacios(risco) / volta)}
            </td>
          </tr>
          <tr>
            <td>Macio</td>
            <td className="has-text-centered">
              {durabilidade.desgasteMacios(risco).toFixed(3)} km
            </td>
            <td className="has-text-centered">
              {parseInt(durabilidade.desgasteMacios(risco) / volta)}
            </td>
          </tr>
          <tr>
            <td>Médio</td>
            <td className="has-text-centered">
              {durabilidade.desgasteMedios(risco).toFixed(3)} km
            </td>
            <td className="has-text-centered">
              {parseInt(durabilidade.desgasteMedios(risco) / volta)}
            </td>
          </tr>
          <tr>
            <td>Duro</td>
            <td className="has-text-centered">
              {durabilidade.desgasteDuros(risco).toFixed(3)} km
            </td>
            <td className="has-text-centered">
              {parseInt(durabilidade.desgasteDuros(risco) / volta)}
            </td>
          </tr>
          <tr>
            <td>Chuva</td>
            <td className="has-text-centered">
              {durabilidade.desgasteChuva(risco).toFixed(3)} km
            </td>
            <td className="has-text-centered">
              {parseInt(durabilidade.desgasteChuva(risco) / volta)}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};
export default TabelaDurabilidade;
