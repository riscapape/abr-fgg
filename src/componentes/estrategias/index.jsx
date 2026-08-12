import TabelaEstrategia from './TabelaEstrategia';
import TabelaEditarEstrategia from './TabelaEditarEstrategia';
import CarroColuna from '../../helpers/CarroColuna';
import PilotoColuna from '../../helpers/PilotoColuna';
import pneus from '../../dados/pneus.json';
import composto from '../../formulas/composto';
import Consumo from '../../formulas/consumo';
import Durabilidade from '../../formulas/durabilidade';
import calcularEstrategias from './calcularEstrategias';
import { useDB } from '../../contexts/DBContext';
import Select from '../../helpers/Select';
import InputNumberInt from '../../helpers/InputNumberInt';
import { useEffect, useMemo } from 'react';

const Estrategias = () => {
  const { temperatura, setTemperatura } = useDB();
  const { risco, setRisco, estrategias, setEstrategias } = useDB();
  const { carro, setCarro } = useDB();
  const { piloto, setPiloto } = useDB();
  const { pista, setPista, corridas } = useDB();
  const { pneu, setPneu } = useDB();
  const { tempoPit, setTempoPit } = useDB();

  const difCompostos = composto(pista, temperatura, pneu);
  const fuel = useMemo(() => new Consumo(pista, carro), [carro, pista]);
  const durabilidade = useMemo(
    () => new Durabilidade(pista, pneu, temperatura, piloto, carro),
    [carro, piloto, pista, pneu, temperatura]
  );
  useEffect(() => {
    setEstrategias(
      calcularEstrategias(
        fuel,
        tempoPit,
        difCompostos,
        pista,
        durabilidade,
        risco
      )
    );
  }, [
    fuel,
    tempoPit,
    difCompostos,
    pista,
    durabilidade,
    risco,
    setEstrategias,
  ]);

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
                />
                <PilotoColuna
                  nome="Experiência"
                  atributo="experiencia"
                  piloto={piloto}
                  setPiloto={setPiloto}
                />
                <PilotoColuna
                  nome="Peso"
                  atributo="peso"
                  piloto={piloto}
                  setPiloto={setPiloto}
                />
                <tr className="has-text-centered">
                  <th>Peça</th>
                  <th>Nível</th>
                </tr>
                <CarroColuna
                  pre="mot"
                  nome="Motor"
                  carro={carro}
                  setCarro={setCarro}
                  largo={true}
                />
                <CarroColuna
                  pre="sus"
                  nome="Suspensão"
                  carro={carro}
                  setCarro={setCarro}
                  largo={true}
                />
                <CarroColuna
                  pre="ele"
                  nome="Eletrônicos"
                  carro={carro}
                  setCarro={setCarro}
                  largo={true}
                />
                <tr className="has-text-centered">
                  <th colSpan="2">Diferença de Compostos</th>
                </tr>
                <tr>
                  <td className="has-text-centered" colSpan="2">
                    {difCompostos} s
                  </td>
                </tr>
                <tr className="has-text-centered">
                  <th colSpan="2">Durabilidade XS CT 0</th>
                </tr>
                <tr>
                  <td className="has-text-centered" colSpan="2">
                    {durabilidade.calcularDurabilidade().toFixed(3)}km
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div className="column is-narrow">
          <TabelaEstrategia estrategias={estrategias} />
        </div>
        <div className="column is-narrow">
          <TabelaEditarEstrategia
            estrategias={estrategias}
            pista={pista}
            fuel={fuel}
          />
        </div>
      </div>
    </div>
  );
};

export default Estrategias;
