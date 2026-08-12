import CarroColuna from '../../helpers/CarroColuna';

const Carro = ({ carro, setCarro }) => {
  return (
    <div className="table-container">
      <p className="label is-small">Carro</p>
      <table className="table is-bordered has-background-light is-size-7">
        <thead>
          <tr className="has-text-centered">
            <th>Peça</th>
            <th>Nível</th>
            <th>%</th>
          </tr>
        </thead>
        <tbody>
          <CarroColuna
            nome="Chassis"
            pre="cha"
            carro={carro}
            setCarro={setCarro}
            desgaste={true}
          />
          <CarroColuna
            nome="Motor"
            pre="mot"
            carro={carro}
            setCarro={setCarro}
            desgaste={true}
          />
          <CarroColuna
            nome="Asa Dianteira"
            pre="asd"
            carro={carro}
            setCarro={setCarro}
            desgaste={true}
          />
          <CarroColuna
            nome="Asa Traseira"
            pre="ast"
            carro={carro}
            setCarro={setCarro}
            desgaste={true}
          />
          <CarroColuna
            nome="Assoalho"
            pre="ass"
            carro={carro}
            setCarro={setCarro}
            desgaste={true}
          />
          <CarroColuna
            nome="Laterais"
            pre="lat"
            carro={carro}
            setCarro={setCarro}
            desgaste={true}
          />
          <CarroColuna
            nome="Radiador"
            pre="rad"
            carro={carro}
            setCarro={setCarro}
            desgaste={true}
          />
          <CarroColuna
            nome="Câmbio"
            pre="cam"
            carro={carro}
            setCarro={setCarro}
            desgaste={true}
          />
          <CarroColuna
            nome="Freios"
            pre="fre"
            carro={carro}
            setCarro={setCarro}
            desgaste={true}
          />
          <CarroColuna
            nome="Suspensão"
            pre="sus"
            carro={carro}
            setCarro={setCarro}
            desgaste={true}
          />
          <CarroColuna
            nome="Eletrônicos"
            pre="ele"
            carro={carro}
            setCarro={setCarro}
            desgaste={true}
          />
        </tbody>
      </table>
    </div>
  );
};

export default Carro;
