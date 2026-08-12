import './App.css';
import Header from './layout/Header';
import Home from './layout/Home';
import Combustivel from './componentes/combustivel';
import Durabilidade from './componentes/durabilidade';
import Setup from './componentes/setup';
import Estrategias from './componentes/estrategias';
import Desgaste from './componentes/desgaste';
import Asas from './componentes/asas';
import Carro from './componentes/carro';
import Piloto from './componentes/piloto';
import Login from './layout/Login';
import Pagina404 from './layout/Pagina404';
import { Switch, Route } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import PrivateRoute from './helpers/PrivateRoute';
import Perfil from './layout/Perfil';
import { DBProvider } from './contexts/DBContext';
import SalvarDados from './componentes/salvar-dados';
import Testes from './componentes/testes';
//import TemperaturaMedia from './componentes/temperatura';
import Planejamento from './componentes/planejamento';
import Corridas from './componentes/corridas';
import Pneus from './componentes/pneus';

const App = () => {
  const location = useLocation();

  return (
    <AuthProvider>
      <DBProvider>
        {location.pathname !== '/login' && <Header />}
        <Switch>
          <Route exact path="/login" component={Login} />
          <PrivateRoute exact path="/" component={Home} />
          <PrivateRoute exact path="/setup" component={Setup} />
          <PrivateRoute exact path="/combustivel" component={Combustivel} />
          <PrivateRoute exact path="/estrategias" component={Estrategias} />
          <PrivateRoute exact path="/desgaste" component={Desgaste} />
          <PrivateRoute exact path="/asas" component={Asas} />
          <PrivateRoute exact path="/durabilidade" component={Durabilidade} />
          <PrivateRoute exact path="/pha" component={Carro} />
          <PrivateRoute exact path="/oa-piloto" component={Piloto} />
          <PrivateRoute path="/perfil" component={Perfil} />
          <PrivateRoute path="/dados" component={SalvarDados} />
          <PrivateRoute path="/testes" component={Testes} />
          <PrivateRoute path="/planejamento" component={Planejamento} />
          <PrivateRoute path="/corridas" component={Corridas} />
          <PrivateRoute path="/pneus" component={Pneus} />
          <PrivateRoute path="/" component={Pagina404} />
        </Switch>
      </DBProvider>
    </AuthProvider>
  );
};

export default App;
