import { useDB } from "../../contexts/DBContext";
import pneus from "../../dados/pneus.json";
import formatNumber from "../../formulas/formatNumber";

const Pneus = () => {
  const { pneu } = useDB();

  return (
    <div className="container is-fluid pt-4 has-background-light">
      <div className="columns is-multiline is-mobile is-centered">
        <div className="column table-container is-narrow">
          <table className="table is-bordered has-background-light is-size-7">
            <thead className="has-text-centered">
              <tr>
                <th>Nome</th>
                <th>Seco</th>
                <th>Molhado</th>
                <th>Pico</th>
                <th>Durabilidade</th>
                <th>Aquecimento</th>
                <th>Custo</th>
              </tr>
            </thead>
            <tbody className="has-text-centered">
              {pneus.map((p) => {
                return (
                  <tr
                    key={p.id}
                    className={p.nome === pneu.nome ? "is-selected" : ""}
                  >
                    <td>{p.nome}</td>
                    <td>{p.seco}</td>
                    <td>{p.molhado}</td>
                    <td>{p.temperatura}°</td>
                    <td>{p.durabilidade}</td>
                    <td>{p.aquecimento}</td>
                    <td>${formatNumber(p.preco)}</td>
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

export default Pneus;
