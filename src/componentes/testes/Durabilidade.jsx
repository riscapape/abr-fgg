const Durabilidade = ({ durabilidade, voltas, volta }) => {
  const desgSupermacio =
    (1 - (volta * (voltas + 1)) / durabilidade.desgasteSupermacios(82)) * 100;
  const desgMacio =
    (1 - (volta * (voltas + 1)) / durabilidade.desgasteMacios(82)) * 100;
  const desgMedio =
    (1 - (volta * (voltas + 1)) / durabilidade.desgasteMedios(82)) * 100;
  const desgDuro =
    (1 - (volta * (voltas + 1)) / durabilidade.desgasteDuros(82)) * 100;
  const desgChuva =
    (1 - (volta * (voltas + 1)) / durabilidade.desgasteChuva(82)) * 100;

  return (
    <div className="table-container">
      <p className="label is-small">Desgaste final dos pneus</p>
      <table className="table is-bordered has-background-light is-size-7">
        <thead>
          <tr className="has-text-centered">
            <th>Pneu</th>
            <th>Desgaste</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Supermacio</td>
            <td
              className={`has-text-centered ${
                desgSupermacio < 0 && 'has-text-danger'
              }`}
            >
              {desgSupermacio.toFixed(1)}%
            </td>
          </tr>
          <tr>
            <td>Macio</td>
            <td
              className={`has-text-centered ${
                desgMacio < 0 && 'has-text-danger'
              }`}
            >
              {desgMacio.toFixed(1)}%
            </td>
          </tr>
          <tr>
            <td>Médio</td>
            <td
              className={`has-text-centered ${
                desgMedio < 0 && 'has-text-danger'
              }`}
            >
              {desgMedio.toFixed(1)}%
            </td>
          </tr>
          <tr>
            <td>Duro</td>
            <td
              className={`has-text-centered ${
                desgDuro < 0 && 'has-text-danger'
              }`}
            >
              {desgDuro.toFixed(1)}%
            </td>
          </tr>
          <tr>
            <td>Chuva (na chuva)</td>
            <td
              className={`has-text-centered ${
                desgChuva < 0 && 'has-text-danger'
              }`}
            >
              {desgChuva.toFixed(1)}%
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};
export default Durabilidade;
