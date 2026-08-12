import PilotoColuna from '../../helpers/PilotoColuna';

const Piloto = ({ piloto, setPiloto }) => {
  return (
    <div className="table-container">
      <p className="label is-small">Piloto</p>
      <table className="table is-bordered has-background-light is-size-7">
        <thead>
          <tr className="has-text-centered">
            <th>Atributo</th>
            <th>Valor</th>
          </tr>
        </thead>
        <tbody>
          <PilotoColuna
            piloto={piloto}
            nome="Concentração"
            atributo="concentracao"
            setPiloto={setPiloto}
          />
          <PilotoColuna
            piloto={piloto}
            nome="Talento"
            atributo="talento"
            setPiloto={setPiloto}
          />
          <PilotoColuna
            piloto={piloto}
            nome="Agressividade"
            atributo="agressividade"
            setPiloto={setPiloto}
          />
          <PilotoColuna
            piloto={piloto}
            nome="Experiência"
            atributo="experiencia"
            setPiloto={setPiloto}
          />
          <PilotoColuna
            piloto={piloto}
            nome="Conhecimento Técnico"
            atributo="conhecimentoTecnico"
            setPiloto={setPiloto}
          />
          <PilotoColuna
            piloto={piloto}
            nome="Peso"
            atributo="peso"
            setPiloto={setPiloto}
          />
        </tbody>
      </table>
    </div>
  );
};

export default Piloto;
