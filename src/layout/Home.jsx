import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="container is-fluid pt-4 has-background-light">
      <div className="content has-text-centered">
        <h3 className="title is-5">
          Seja bem-vindo à
          <span className="title is-3 has-text-success"> ABR-FGG</span> !
        </h3>
        <p className="subtitle is-5">
          A Ferramenta de Gerenciamento do GPRO exclusiva das equipes:
        </p>
        <li>Amazonas Brasil Racing I</li>
        <li>Amazonas Brasil Racing II</li>

        <p className="subtitle is-6 pt-5">
          Salve os dados da corrida para utilizá-los nas outras páginas. Entre
          na página <strong>Salvar Dados</strong> ou clique no botão abaixo:
        </p>
        <Link to="/dados" className="button is-success">
          Salvar Dados
        </Link>
        <p className="subtitle is-5 pt-4">Membros das equipes:</p>
        <div className="columns is-centered">
          <div className="column is-narrow">
            <div className="card">
              <div className="card-content has-text-left">
                <p className="title is-5">ABR I</p>
                <li>Edenilson Oliveira</li>
                <li>Fabricio Gadelha</li>
                <li>Wendell Kill</li>
                <li>Joao Silva Junior</li>
                <li>Paulo Guarim</li>
                <li>Paulo Soares</li>
                <li>Fábio Brito</li>
                <li>Thiago Cristofolini</li>
                <li>Ábne Soares</li>
                <li>Joabe Reis Silva</li>
              </div>
            </div>
          </div>
          <div className="column is-narrow">
            <div className="card">
              <div className="card-content has-text-left">
                <p className="title is-5">ABR II</p>
                <li>Allecio Nagleydson</li>
                <li>Tadeu Bolzan</li>
                <li>Guilherme Zahn</li>
                <li>Caíke Kauling</li>
                <li>Guilherme Henrique</li>
                <li>Lucas Floriano De Souza</li>
                <li>George Roriz</li>
                <li>Edson Carvalho</li>
                <li>Josiana Lobo</li>
                <li>Nuno Santos</li>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
