import Consumo from '../../formulas/consumo';
import { useDB } from '../../contexts/DBContext';
import CarroColuna from '../../helpers/CarroColuna';
import TabelaConsumo from './TabelaConsumo';
import TabelaPerda from './TabelaPerda';
import Select from '../../helpers/Select';

const Combustivel = () => {
  const { pista, setPista, corridas } = useDB();
  const { carro, setCarro } = useDB();
  const { tempoPit, setTempoPit } = useDB();

  const fuel = new Consumo(pista, carro);

  if (tempoPit > 60) setTempoPit(60);

  return (
    <div className="container is-fluid pt-4 has-background-light">
      <div className="columns is-multiline is-mobile is-centered">
        <div className="column is-narrow">
          <Select
            state={pista}
            setState={setPista}
            label="Pista"
            data={corridas}
          />
        </div>
        <div className="column is-narrow is-5-mobile">
          <label className="label is-small">Tempo do pit</label>
          <input
            className="input has-text-centered is-small"
            type="number"
            min="0"
            max="60"
            step="0.1"
            value={tempoPit}
            onChange={(evt) =>
              setTempoPit(
                isNaN(parseFloat(evt.target.value))
                  ? ''
                  : parseFloat(evt.target.value)
              )
            }
            onBlur={() => tempoPit === '' && setTempoPit(0)}
          />
        </div>
      </div>
      <div className="columns is-multiline is-mobile is-centered">
        <div className="column is-narrow">
          <p className="label is-small">Carro</p>
          <table className="table is-bordered has-background-light is-size-7">
            <thead>
              <tr className="has-text-centered">
                <th>Peça</th>
                <th>Nível</th>
              </tr>
            </thead>
            <tbody>
              <CarroColuna
                nome="Motor"
                pre="mot"
                carro={carro}
                setCarro={setCarro}
                desgaste={false}
                editavel={true}
              />
              <CarroColuna
                nome="Eletrônicos"
                pre="ele"
                carro={carro}
                setCarro={setCarro}
                desgaste={false}
                editavel={true}
              />
            </tbody>
          </table>
        </div>

        <div className="column is-narrow">
          <TabelaConsumo pista={pista} fuel={fuel} />
        </div>
        <div className="column is-narrow">
          <TabelaPerda tempoPit={tempoPit} fuel={fuel} />
        </div>
      </div>
    </div>
  );
};

export default Combustivel;
