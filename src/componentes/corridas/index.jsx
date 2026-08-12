import { useDB } from "../../contexts/DBContext";
import maiorPHA from "../../formulas/maiorPHA";

const Corridas = () => {
  const { corridas, pista } = useDB();

  console.log("aqui!!!!!", corridas);

  return (
    <div className="container is-fluid pt-4 has-background-light">
      <div className="columns is-multiline is-mobile is-centered">
        <div className="column table-container is-narrow">
          <table className="table is-bordered has-background-light is-size-7">
            <thead className="has-text-centered">
              <tr>
                <th>#</th>
                <th colSpan="2">Corrida</th>
                <th>Potência</th>
                <th>Dirigibilidade</th>
                <th>Aceleração</th>
                <th>Ultrapassagem</th>
                <th>Combustível</th>
                <th>Pneus</th>
                <th>Suspensão</th>
                <th>Aderência</th>
              </tr>
            </thead>
            <tbody className="has-text-centered">
              {corridas.map((corrida, idx) => {
                return (
                  <tr
                    key={corrida.id}
                    className={corrida.nome === pista.nome ? "is-selected" : ""}
                  >
                    <td>{idx + 1}</td>
                    <td>{corrida.nome}</td>
                    <td>
                      <strong>{maiorPHA(corrida)}</strong>
                    </td>
                    <td
                      className={`has-text-${
                        maiorPHA(corrida) === "P"
                          ? "danger-dark has-text-weight-bold"
                          : "black"
                      }`}
                    >
                      {corrida.potencia}
                    </td>
                    <td
                      className={`has-text-${
                        maiorPHA(corrida) === "H"
                          ? "danger-dark has-text-weight-bold"
                          : "black"
                      }`}
                    >
                      {corrida.dirigibilidade}
                    </td>
                    <td
                      className={`has-text-${
                        maiorPHA(corrida) === "A"
                          ? "danger-dark has-text-weight-bold"
                          : "black"
                      }`}
                    >
                      {corrida.aceleracao}
                    </td>
                    <td>{corrida.ultrapassagem}</td>
                    <td>{corrida.consumo}</td>
                    <td>{corrida.desgaste}</td>
                    <td>{corrida.suspensao}</td>
                    <td>{corrida.aderencia}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Corridas;
