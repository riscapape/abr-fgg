import TabelaAjuste from './TabelaAjuste';
import { useDB } from '../../contexts/DBContext';
import Select from '../../helpers/Select';

const Asas = () => {
  const { pista, setPista, corridas } = useDB();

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
      </div>
      <div className="columns is-multiline is-mobile is-centered">
        <TabelaAjuste pista={pista} />
      </div>
    </div>
  );
};

export default Asas;
