const InfoPista = ({ state }) => {
  return (
    <div className="container is-fluid pt-4">
      <p className="title is-5 has-text-centered">Informações da Pista</p>
      <div className="columns is-multiline is-mobile is-centered">
        <div className="column is-narrow">
          <p>
            Nome: <strong>{state.nome}</strong>
          </p>
          <p>
            País: <strong>{state.pais}</strong>
          </p>
          <p>
            Distância: <strong>{state.km}km</strong>
          </p>
          <p>
            Voltas: <strong>{state.numVoltas}</strong>
          </p>
          <p>
            Distância de volta: <strong>{state.volta}km</strong>
          </p>
          <p>
            Número de curvas: <strong>{state.curvas}</strong>
          </p>
          <p>
            Entrada/Saída dos boxes: <strong>{state.pits}s</strong>
          </p>
        </div>
        <div className="column is-narrow">
          <p>
            Potência: <strong>{state.potencia}</strong>
          </p>
          <p>
            Dirigibilidade: <strong>{state.dirigibilidade}</strong>
          </p>
          <p>
            Aceleração: <strong>{state.aceleracao}</strong>
          </p>
          <p>
            Downforce: <strong>{state.downforce}</strong>
          </p>
          <p>
            Ultrapassagem: <strong>{state.ultrapassagem}</strong>
          </p>
          <p>
            Rigidez da suspensão: <strong>{state.suspensao}</strong>
          </p>
          <p>
            Consumo de combustível: <strong>{state.consumo}</strong>
          </p>
          <p>
            Desgaste de pneus: <strong>{state.desgaste}</strong>
          </p>
          <p>
            Nível de aderência: <strong>{state.aderencia}</strong>
          </p>
        </div>
      </div>
    </div>
  );
};

export default InfoPista;
