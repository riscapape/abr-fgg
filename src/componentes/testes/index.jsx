import { useDB } from '../../contexts/DBContext';
import Consumo from '../../formulas/consumo';
import Calculo from '../../formulas/durabilidade';
import InputNumberInt from '../../helpers/InputNumberInt';
import Select from '../../helpers/Select';
import SetupTabela from '../setup/SetupTabela';
import Combustivel from './Combustivel';
import Durabilidade from './Durabilidade';

const Testes = () => {
  const { pistaTeste, tempTestes, setTempTestes } = useDB();
  const { pneu, setPneu, climaTestes, setClimaTestes } = useDB();
  const { carro, piloto, voltasStint, setVoltasStint } = useDB();

  const fuel = new Consumo(pistaTeste, carro);
  const combSeco = Math.ceil(
    ((fuel.consumoSeco() * pistaTeste.km) / pistaTeste.numVoltas) *
      (voltasStint + 1)
  );
  const combChuva = Math.ceil(
    ((fuel.consumoChuva() * pistaTeste.km) / pistaTeste.numVoltas) *
      (voltasStint + 1)
  );

  const durabilidade = new Calculo(pistaTeste, pneu, tempTestes, piloto, carro);

  return (
    <div className="container is-fluid pt-4 has-background-light">
      <div className="columns is-multiline is-mobile is-centered">
        <div className="column is-narrow">
          <Select
            state={pistaTeste}
            setState={() => {}}
            label="Pista de Testes"
            data={pistaTeste}
          />
        </div>
        <div className="column is-narrow">
          <Select state={pneu} setState={setPneu} label="Pneu" />
        </div>
        <div className="column is-narrow">
          <InputNumberInt
            state={tempTestes}
            setState={setTempTestes}
            max={50}
            label="Temperatura"
          />
        </div>
        <div className="column is-narrow">
          <label className="label is-small">Clima</label>
          <div className="select is-small">
            <select
              className="no-border"
              defaultValue={climaTestes}
              onChange={(evt) => setClimaTestes(evt.target.value)}
            >
              <option value="seco">Seco</option>
              <option value="chuva">Chuva</option>
            </select>
          </div>
        </div>
        <div className="column is-narrow">
          <InputNumberInt
            state={voltasStint}
            setState={setVoltasStint}
            max={50}
            min={5}
            label="Voltas do stint"
          />
        </div>
      </div>
      <div className="columns is-multiline is-mobile is-centered">
        <div className="column is-narrow">
          <SetupTabela
            titulo="Setup do stint"
            pista={pistaTeste}
            carro={carro}
            piloto={piloto}
            wing={0}
            temp={tempTestes}
            climaDB={climaTestes}
          />
        </div>
        <div className="column is-narrow">
          <Combustivel
            combChuva={combChuva}
            combSeco={combSeco}
            clima={climaTestes}
          />
        </div>
        <div className="column is-narrow">
          <Durabilidade
            durabilidade={durabilidade}
            voltas={voltasStint}
            volta={pistaTeste.volta}
          />
        </div>
      </div>
    </div>
  );
};

export default Testes;
