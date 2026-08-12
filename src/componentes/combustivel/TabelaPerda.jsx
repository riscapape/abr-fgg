const TabelaPerda = ({ fuel, tempoPit }) => {
  const numPits = [1, 2, 3, 4, 5, 6, 7];

  return (
    <div className="table-container">
      <p className="label is-small">Perdas de tempo</p>
      <table className="table is-bordered has-background-light is-size-7">
        <thead>
          <tr className="has-text-centered">
            <th>N° Pits</th>
            <th>Combustível</th>
            <th>Pits</th>
          </tr>
        </thead>
        <tbody>
          {numPits.map((num) => {
            return (
              <tr className="has-text-centered" key={num}>
                <th>{num}</th>
                <td>{fuel.perdaPorCombustivel(num).toFixed(3)} s</td>
                <td>{fuel.perdaPorPits(tempoPit, num).toFixed(3)} s</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default TabelaPerda;
