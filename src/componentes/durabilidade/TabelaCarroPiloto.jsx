import CarroColuna from '../../helpers/CarroColuna';
import PilotoColuna from '../../helpers/PilotoColuna';

const TabelaCarroPiloto = ({
  piloto,
  carro,
  setCarro,
  setPiloto,
  difCompostos,
}) => {
  return (
    <div className="table-container">
      <p className="label is-small">Piloto / Carro</p>
      <table className="table is-bordered has-background-light is-size-7">
        <thead>
          <tr className="has-text-centered">
            <th>Atributo</th>
            <th>Valor</th>
          </tr>
        </thead>
        <tbody>
          <PilotoColuna
            nome="Agressividade"
            atributo="agressividade"
            piloto={piloto}
            setPiloto={setPiloto}
            editavel={true}
          />
          <PilotoColuna
            nome="Experiência"
            atributo="experiencia"
            piloto={piloto}
            setPiloto={setPiloto}
            editavel={true}
          />
          <PilotoColuna
            nome="Peso"
            atributo="peso"
            piloto={piloto}
            setPiloto={setPiloto}
            editavel={true}
          />
          <tr className="has-text-centered">
            <th>Peça</th>
            <th>Nível</th>
          </tr>
          <CarroColuna
            pre="sus"
            nome="Suspensão"
            carro={carro}
            setCarro={setCarro}
            largo={true}
            editavel={true}
          />
          <tr className="has-text-centered">
            <th colSpan="2">Diferença de Compostos</th>
          </tr>
          <tr>
            <td className="has-text-centered" colSpan="2">
              {difCompostos} s
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default TabelaCarroPiloto;
