import PilotoColuna from '../../helpers/PilotoColuna';
import { calcularZS, calcularOAGMT } from '../../formulas/piloto';
import { useDB } from '../../contexts/DBContext';
import { useState } from 'react';

const Piloto = () => {
  const { piloto } = useDB();

  const [pilotoSim, setPilotoSim] = useState(piloto);

  const total = calcularOAGMT(pilotoSim);
  const zs = calcularZS(pilotoSim);

  return (
    <div className="container is-fluid pt-4 has-background-light">
      <div className="columns is-multiline is-mobile is-centered">
        <div className="column is-narrow">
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
                <tr>
                  <th>Total</th>
                  <td className="has-text-centered">
                    <strong className="has-text-link-dark">
                      {total.toFixed(1)}
                    </strong>
                  </td>
                </tr>
                <tr>
                  <th>ZS</th>
                  <td className="has-text-centered">
                    <strong className="has-text-link-dark">
                      {zs.toFixed(1)}
                    </strong>
                  </td>
                </tr>
                <PilotoColuna
                  piloto={pilotoSim}
                  nome="Concentração"
                  atributo="concentracao"
                  setPiloto={setPilotoSim}
                  max={250}
                  editavel={true}
                />
                <PilotoColuna
                  piloto={pilotoSim}
                  nome="Talento"
                  atributo="talento"
                  setPiloto={setPilotoSim}
                  max={250}
                  editavel={true}
                />
                <PilotoColuna
                  piloto={pilotoSim}
                  nome="Agressividade"
                  atributo="agressividade"
                  setPiloto={setPilotoSim}
                  max={250}
                  editavel={true}
                />
                <PilotoColuna
                  piloto={pilotoSim}
                  nome="Experiência"
                  atributo="experiencia"
                  setPiloto={setPilotoSim}
                  max={300}
                  editavel={true}
                />
                <PilotoColuna
                  piloto={pilotoSim}
                  nome="Conhecimento Técnico"
                  atributo="conhecimentoTecnico"
                  setPiloto={setPilotoSim}
                  max={250}
                  editavel={true}
                />
                <PilotoColuna
                  piloto={pilotoSim}
                  nome="Resistência"
                  atributo="resistencia"
                  setPiloto={setPilotoSim}
                  max={250}
                  editavel={true}
                />
                <PilotoColuna
                  piloto={pilotoSim}
                  nome="Carisma"
                  atributo="carisma"
                  setPiloto={setPilotoSim}
                  max={250}
                  editavel={true}
                />
                <PilotoColuna
                  piloto={pilotoSim}
                  nome="Motivação"
                  atributo="motivacao"
                  setPiloto={setPilotoSim}
                  max={250}
                  editavel={true}
                />
                <PilotoColuna
                  piloto={pilotoSim}
                  nome="Reputação"
                  atributo="reputacao"
                  setPiloto={setPilotoSim}
                  max={250}
                  editavel={true}
                />
                <PilotoColuna
                  piloto={pilotoSim}
                  nome="Peso"
                  atributo="peso"
                  setPiloto={setPilotoSim}
                  max={110}
                  editavel={true}
                />
                <PilotoColuna
                  piloto={pilotoSim}
                  nome="Idade"
                  atributo="idade"
                  setPiloto={setPilotoSim}
                  max={40}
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

export default Piloto;
