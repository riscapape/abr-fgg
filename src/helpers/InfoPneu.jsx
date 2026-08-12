import formatNumber from '../formulas/formatNumber';

const InfoPneu = ({ state }) => {
  return (
    <div className="container is-fluid pt-4">
      <p className="title is-5 has-text-centered">Informações do Pneu</p>
      <div className="columns is-multiline is-mobile is-centered">
        <div className="column is-narrow">
          <p>
            Nome: <strong>{state.nome}</strong>
          </p>
          <p>
            Desempenho no seco: <strong>{state.seco}</strong>
          </p>
          <p>
            Desempenho no molhado: <strong>{state.molhado}</strong>
          </p>
          <p>
            Temperatura de pico: <strong>{state.temperatura}°C</strong>
          </p>
          <p>
            Durabilidade: <strong>{state.durabilidade}</strong>
          </p>
          <p>
            Distância de aquecimento: <strong>{state.aquecimento}</strong>
          </p>
          <p>
            Custo por corrida: <strong>${formatNumber(state.preco)}</strong>
          </p>
        </div>
      </div>
    </div>
  );
};

export default InfoPneu;
