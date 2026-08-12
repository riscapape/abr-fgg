import PilotoColuna from '../../helpers/PilotoColuna';

const DadosPiloto = ({ piloto, setPiloto }) => {
  return (
    <div className="table-container ">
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
            max={250}
            editavel={true}
          />
          <PilotoColuna
            piloto={piloto}
            nome="Talento"
            atributo="talento"
            setPiloto={setPiloto}
            max={250}
            editavel={true}
          />
          <PilotoColuna
            piloto={piloto}
            nome="Agressividade"
            atributo="agressividade"
            setPiloto={setPiloto}
            max={250}
            editavel={true}
          />
          <PilotoColuna
            piloto={piloto}
            nome="Experiência"
            atributo="experiencia"
            setPiloto={setPiloto}
            max={300}
            editavel={true}
          />
          <PilotoColuna
            piloto={piloto}
            nome="Conhecimento Técnico"
            atributo="conhecimentoTecnico"
            setPiloto={setPiloto}
            max={250}
            editavel={true}
          />
          <PilotoColuna
            piloto={piloto}
            nome="Resistência"
            atributo="resistencia"
            setPiloto={setPiloto}
            max={250}
            editavel={true}
          />
          <PilotoColuna
            piloto={piloto}
            nome="Carisma"
            atributo="carisma"
            setPiloto={setPiloto}
            max={250}
            editavel={true}
          />
          <PilotoColuna
            piloto={piloto}
            nome="Motivação"
            atributo="motivacao"
            setPiloto={setPiloto}
            max={250}
            editavel={true}
          />
          <PilotoColuna
            piloto={piloto}
            nome="Reputação"
            atributo="reputacao"
            setPiloto={setPiloto}
            max={250}
            editavel={true}
          />
          <PilotoColuna
            piloto={piloto}
            nome="Peso"
            atributo="peso"
            setPiloto={setPiloto}
            max={110}
            editavel={true}
          />
          <PilotoColuna
            piloto={piloto}
            nome="Idade"
            atributo="idade"
            setPiloto={setPiloto}
            max={40}
            editavel={true}
          />
        </tbody>
      </table>
    </div>
  );
};

export default DadosPiloto;
