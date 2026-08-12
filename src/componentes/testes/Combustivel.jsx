const Combustivel = ({ combChuva, combSeco, clima }) => {
  return (
    <div className="table-container">
      <p className="label is-small">Combustível do stint</p>
      <table className="table is-bordered has-text-centered has-background-light is-size-7">
        <thead>
          <tr className="has-text-centered">
            <th>Quantidade</th>
          </tr>
        </thead>
        <tbody>
          <tr className="has-text-centered">
            <td>{clima === 'chuva' ? combChuva : combSeco} lts</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default Combustivel;
