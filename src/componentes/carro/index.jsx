import { useState } from 'react';
import CarroColuna from '../../helpers/CarroColuna';
import { useDB } from '../../contexts/DBContext';
import calcularPHA from '../../formulas/pha';
import checarMaximo from '../../helpers/checarMaximo';

const Carro = () => {
  const { carro } = useDB();
  const [carroSim, setCarroSim] = useState(carro);
  const [testes, setTestes] = useState({
    p: 0,
    h: 0,
    a: 0,
  });

  const pha = calcularPHA(carroSim);

  return (
    <div className="container is-fluid pt-4 has-background-light">
      <div className="columns is-multiline is-mobile is-centered">
        <div className="column is-narrow">
          <div className="table-container">
            <p className="label is-small">PHA</p>
            <table className="table is-bordered has-text-centered has-background-light is-size-7">
              <thead>
                <tr className="has-text-centered">
                  <th>P</th>
                  <th>H</th>
                  <th>A</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>{Math.round(pha.p) + testes.p}</td>
                  <td>{Math.round(pha.h) + testes.h}</td>
                  <td>{Math.round(pha.a) + testes.a}</td>
                </tr>
                <tr>
                  <th colSpan="3">Pontos de Testes</th>
                </tr>
                <tr>
                  <td className="p-0 m-0">
                    <input
                      className="input has-text-centered is-static has-background-white is-small"
                      type="number"
                      min="0"
                      max="99"
                      value={testes.p}
                      onChange={(evt) => {
                        setTestes({
                          ...testes,
                          p: checarMaximo(evt),
                        });
                      }}
                      onBlur={() =>
                        testes.p === '' &&
                        setTestes({
                          ...testes,
                          p: 0,
                        })
                      }
                    />
                  </td>
                  <td className="p-0 m-0">
                    <input
                      className="input has-text-centered is-static has-background-white is-small"
                      type="number"
                      min="0"
                      max="99"
                      value={testes.h}
                      onChange={(evt) => {
                        setTestes({
                          ...testes,
                          h: checarMaximo(evt),
                        });
                      }}
                      onBlur={() =>
                        testes.h === '' &&
                        setTestes({
                          ...testes,
                          h: 0,
                        })
                      }
                    />
                  </td>
                  <td className="p-0 m-0">
                    <input
                      className="input has-text-centered is-static has-background-white is-small"
                      type="number"
                      min="0"
                      max="99"
                      value={testes.a}
                      onChange={(evt) => {
                        setTestes({
                          ...testes,
                          a: checarMaximo(evt),
                        });
                      }}
                      onBlur={() =>
                        testes.a === '' &&
                        setTestes({
                          ...testes,
                          a: 0,
                        })
                      }
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div className="column is-narrow">
          <div className="table-container">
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
                  nome="Chassis"
                  pre="cha"
                  carro={carroSim}
                  setCarro={setCarroSim}
                  editavel={true}
                />
                <CarroColuna
                  nome="Motor"
                  pre="mot"
                  carro={carroSim}
                  setCarro={setCarroSim}
                  editavel={true}
                />
                <CarroColuna
                  nome="Asa Dianteira"
                  pre="asd"
                  carro={carroSim}
                  setCarro={setCarroSim}
                  editavel={true}
                />
                <CarroColuna
                  nome="Asa Traseira"
                  pre="ast"
                  carro={carroSim}
                  setCarro={setCarroSim}
                  editavel={true}
                />
                <CarroColuna
                  nome="Assoalho"
                  pre="ass"
                  carro={carroSim}
                  setCarro={setCarroSim}
                  editavel={true}
                />
                <CarroColuna
                  nome="Laterais"
                  pre="lat"
                  carro={carroSim}
                  setCarro={setCarroSim}
                  editavel={true}
                />
                <CarroColuna
                  nome="Radiador"
                  pre="rad"
                  carro={carroSim}
                  setCarro={setCarroSim}
                  editavel={true}
                />
                <CarroColuna
                  nome="Câmbio"
                  pre="cam"
                  carro={carroSim}
                  setCarro={setCarroSim}
                  editavel={true}
                />
                <CarroColuna
                  nome="Freios"
                  pre="fre"
                  carro={carroSim}
                  setCarro={setCarroSim}
                  editavel={true}
                />
                <CarroColuna
                  nome="Suspensão"
                  pre="sus"
                  carro={carroSim}
                  setCarro={setCarroSim}
                  editavel={true}
                />
                <CarroColuna
                  nome="Eletrônicos"
                  pre="ele"
                  carro={carroSim}
                  setCarro={setCarroSim}
                  editavel={true}
                />
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Carro;
