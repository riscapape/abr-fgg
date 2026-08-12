import { useState } from "react";
import { useDB } from "../../contexts/DBContext";
import wingSplit from "../../formulas/wingSplit";
import Select from "../../helpers/Select";
import TabelaAjuste from "../asas/TabelaAjuste";
//import Carro from './Carro';
//import Piloto from './Piloto';
import SetupTabela from "./SetupTabela";
import pistas from "../../dados/pistas.json";

function Setup() {
  const { pista, setPista, corridas } = useDB();
  const { carro, temp, wing, setWing } = useDB();
  const { piloto, temperatura } = useDB();

  const corrida = pistas.filter((p) => p.nome === pista.nome);

  const [asa, setAsa] = useState(0);

  if (wing > 499) {
    setWing(499);
  } else if (wing < -499) {
    setWing(-499);
  }

  const base = wingSplit(
    corrida[0],
    asa,
    carro,
    piloto,
    temp.tempQ1,
    temp.climaQ1
  );

  return (
    <div className="container is-fluid pt-4 has-background-light">
      <div className="columns is-multiline is-mobile is-centered">
        <div className="column is-narrow">
          <Select
            state={corrida[0]}
            setState={setPista}
            label="Pista"
            data={corridas}
          />
        </div>
        <div className="column is-narrow is-5-mobile">
          <label className="label is-small">Divisão de Asas</label>
          <input
            className="input has-text-centered is-small"
            type="number"
            min="-499"
            max="499"
            value={wing}
            onChange={(evt) =>
              setWing(
                isNaN(parseInt(evt.target.value))
                  ? ""
                  : parseInt(evt.target.value)
              )
            }
            onBlur={() => wing === "" && setWing(0)}
          />
        </div>
        <div className="column is-narrow is-5-mobile">
          <label className="label is-small">Fórmula Analyzer</label>
          <p className="subtitle is-6 has-text-centered">{Math.round(base)}</p>
        </div>
      </div>
      <div className="columns is-multiline is-mobile is-centered">
        {/* <div className="column is-narrow">
          <Piloto piloto={piloto} setPiloto={setPiloto} />
        </div>
        <div className="column is-narrow">
          <Carro carro={carro} setCarro={setCarro} />
        </div> */}
        <div className="column is-narrow">
          <SetupTabela
            carro={carro}
            pista={pista}
            piloto={piloto}
            wing={wing}
            titulo="Setup Q1"
            temp={temp.tempQ1}
            climaDB={temp.climaQ1}
            setAsa={setAsa}
          />
        </div>
        <div className="column is-narrow">
          <SetupTabela
            carro={carro}
            pista={pista}
            piloto={piloto}
            wing={wing}
            titulo="Setup Q2"
            temp={temp.tempQ2}
            climaDB={temp.climaQ2}
          />
        </div>
        <div className="column is-narrow">
          <SetupTabela
            carro={carro}
            pista={pista}
            piloto={piloto}
            wing={wing}
            titulo="Setup Corrida"
            temp={temperatura}
            climaDB={temp.climaCorrida}
          />
        </div>
        <TabelaAjuste pista={pista} />
      </div>
    </div>
  );
}

export default Setup;
