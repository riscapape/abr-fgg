import TabelaCarroPiloto from './TabelaCarroPiloto';
import TabelaDurabilidade from './TabelaDurabilidade';
import { useDB } from '../../contexts/DBContext';
import pneus from '../../dados/pneus.json';
import Calculo from '../../formulas/durabilidade';
import composto from '../../formulas/composto';
import Select from '../../helpers/Select';
import InputNumberInt from '../../helpers/InputNumberInt';

const Durabilidade = () => {
  const { pista, setPista, corridas } = useDB();
  const { temperatura, setTemperatura } = useDB();
  const { risco, setRisco } = useDB();
  const { carro, setCarro } = useDB();
  const { piloto, setPiloto } = useDB();
  const { pneu, setPneu } = useDB();

  const difCompostos = composto(pista, temperatura, pneu);

  const durabilidade = new Calculo(pista, pneu, temperatura, piloto, carro);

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
        <div className="column is-narrow">
          <Select state={pneu} setState={setPneu} label="Pneu" data={pneus} />
        </div>

        <div className="column is-narrow">
          <label className="label is-small">Temperatura</label>
          <input
            className="input has-text-centered is-small"
            type="number"
            min="0"
            max="50"
            step="0.001"
            value={temperatura}
            onChange={(evt) =>
              setTemperatura(
                isNaN(parseFloat(evt.target.value))
                  ? ''
                  : parseFloat(evt.target.value)
              )
            }
            onBlur={() => temperatura === '' && setTemperatura(0)}
          />
        </div>
        <div className="column is-narrow">
          <InputNumberInt
            state={risco}
            setState={setRisco}
            max={100}
            label="Risco CT"
          />
        </div>
      </div>
      <div className="columns is-multiline is-mobile is-centered">
        <div className="column is-narrow">
          <TabelaCarroPiloto
            piloto={piloto}
            setPiloto={setPiloto}
            carro={carro}
            setCarro={setCarro}
            difCompostos={difCompostos}
            pits={pista.pits}
          />
        </div>
        <div className="column is-narrow">
          <TabelaDurabilidade
            durabilidade={durabilidade}
            risco={risco}
            volta={pista.volta}
          />
        </div>
      </div>
    </div>
  );
};

export default Durabilidade;
