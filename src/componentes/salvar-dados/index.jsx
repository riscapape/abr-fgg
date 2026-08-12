import { useDB } from "../../contexts/DBContext";
import { useState } from "react";
import DadosCarro from "./DadosCarro";
import DadosPiloto from "./DadosPiloto";
import pneus from "../../dados/pneus.json";
import { useAuth } from "../../contexts/AuthContext";
import DadosCorrida from "./DadosCorrida";
import InputNumberInt from "../../helpers/InputNumberInt";
import Select from "../../helpers/Select";
import Temperatura from "../temperatura";
import PHATestes from "./PHATestes";
import { mudarNome } from "../../firebase/auth";

const SalvarDados = () => {
  const { temperatura, setTemperatura, temp, setTemp } = useDB();
  const { risco, setRisco, atualizarDados } = useDB();
  const { carro, setCarro, atualizarCarro } = useDB();
  const { piloto, setPiloto, atualizarPiloto } = useDB();
  const { pista, setPista, corridas } = useDB();
  const { pneu, setPneu, tempCorrida, setTempCorrida } = useDB();
  const { tempoPit, setTempoPit, phaTestes, setPHATestes } = useDB();

  const { currentUser } = useAuth();

  const [mensagem, setMensagem] = useState([]);

  //mudarNome("Guilherme Henrique");

  if (tempoPit > 60) setTempoPit(60);

  const handleSubmit = async (evt) => {
    evt.preventDefault();
    setMensagem([]);
    try {
      await atualizarCarro(carro);
      await atualizarPiloto(piloto);
      await atualizarDados({
        pista,
        pneu,
        temperatura,
        risco,
        tempoPit,
        userId: currentUser.uid,
        temp: { ...temp, tempCorrida: temperatura },
        tempCorrida,
        phaTestes,
      });
      setMensagem(["success", "Dados atualizados!"]);
    } catch (error) {
      setMensagem(["danger", "Erro ao atualizar dados!"]);
      console.log(error);
    }
  };

  return (
    <div className="container is-fluid pt-4 has-background-light">
      <form onSubmit={(evt) => handleSubmit(evt)}>
        <div className="columns is-multiline is-mobile is-centered">
          <div className="column is-narrow">
            <Select
              state={pista}
              setState={setPista}
              label="Pista"
              data={corridas}
              editavel={true}
            />
          </div>
          <div className="column is-narrow">
            <Select
              state={pneu}
              setState={setPneu}
              label="Pneu"
              data={pneus}
              editavel={true}
            />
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
                    ? ""
                    : parseFloat(evt.target.value)
                )
              }
              onBlur={() => temperatura === "" && setTemperatura(0)}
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
          <div className="column is-narrow">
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
                    ? ""
                    : parseFloat(evt.target.value)
                )
              }
              onBlur={() => tempoPit === "" && setTempoPit(0)}
            />
          </div>
        </div>
        <div className="columns is-multiline is-mobile is-centered">
          <div className="column is-narrow">
            <DadosCorrida
              temp={temp}
              setTemp={setTemp}
              temperatura={temperatura}
            />
            <PHATestes phaTestes={phaTestes} setPHATestes={setPHATestes} />
            {mensagem && (
              <div
                className={`notification is-${mensagem[0]} is-light has-text-centered p-1`}
              >
                {mensagem[1]}
              </div>
            )}
          </div>

          <Temperatura
            tempCorrida={tempCorrida}
            setTempCorrida={setTempCorrida}
          />

          <div className="column is-narrow">
            <DadosCarro carro={carro} setCarro={setCarro} />
          </div>
          <div className="column is-narrow">
            <DadosPiloto piloto={piloto} setPiloto={setPiloto} />
          </div>
        </div>
        <div className="block is-fullwidth has-text-centered">
          <button className="button is-success">Salvar Dados</button>
        </div>
      </form>
    </div>
  );
};

export default SalvarDados;
