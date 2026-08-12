import { useRef, useState } from 'react';
import { Link, useHistory } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Modal from '../helpers/Modal';

const Header = () => {
  const [ativo, setAtivo] = useState(false);
  const [modal, setModal] = useState(false);

  const { currentUser, logout } = useAuth();

  const history = useHistory();

  const dropdownRef = useRef(null);
  const infoRef = useRef(null);
  const perfilRef = useRef(null);

  const handleLogout = async () => {
    try {
      await logout();
      history.push('/login');
    } catch (error) {
      console.log('Erro ao sair', error);
    }
  };

  const fecharDropdown = (ref) => {
    const drop = ref.current;
    drop.className = 'navbar-item has-dropdown';
    setAtivo(false);
    setTimeout(
      () => (drop.className = 'navbar-item has-dropdown is-hoverable'),
      100
    );
  };

  return (
    <nav
      className="navbar is-fixed-top is-success mb-4"
      role="navigation"
      aria-label="main navigation"
    >
      <div className="navbar-brand">
        <Link className="navbar-item" to="/" onClick={() => setAtivo(false)}>
          <p className="title is-4 has-text-white">ABR-FGG</p>
        </Link>

        <Link
          to="#"
          onClick={() => {
            setAtivo(!ativo);
          }}
          role="button"
          className={`navbar-burger burger ${ativo ? 'is-active' : ''}`}
          aria-label="menu"
          aria-expanded="false"
          data-target="navbarBasic"
        >
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
        </Link>
      </div>

      <div
        id="navbarBasic"
        className={`navbar-menu ${ativo ? 'is-active' : ''}`}
      >
        <div className="navbar-start">
          <Link
            className="navbar-item"
            to="/dados"
            onClick={() => setAtivo(false)}
          >
            Salvar Dados
          </Link>
          <Link
            className="navbar-item"
            to="/estrategias"
            onClick={() => setAtivo(false)}
          >
            Estratégias
          </Link>
          <Link
            className="navbar-item"
            to="/desgaste"
            onClick={() => setAtivo(false)}
          >
            Desgaste
          </Link>
          <Link
            className="navbar-item"
            to="/planejamento"
            onClick={() => setAtivo(false)}
          >
            Planejamento
          </Link>
          <Link
            className="navbar-item"
            to="/testes"
            onClick={() => setAtivo(false)}
          >
            Testes
          </Link>
          <Link
            className="navbar-item"
            to="/setup"
            onClick={() => setAtivo(false)}
          >
            Setup
          </Link>

          <div
            ref={dropdownRef}
            className="navbar-item has-dropdown is-hoverable"
          >
            <span className="navbar-link">Calculadora</span>

            <div className="navbar-dropdown">
              <Link
                className="navbar-item"
                to="/durabilidade"
                onClick={() => fecharDropdown(dropdownRef)}
              >
                Durabilidade
              </Link>
              <hr className="navbar-divider" />
              <Link
                className="navbar-item"
                to="/combustivel"
                onClick={() => fecharDropdown(dropdownRef)}
              >
                Combustível
              </Link>
              <hr className="navbar-divider" />
              <Link
                className="navbar-item"
                to="/asas"
                onClick={() => fecharDropdown(dropdownRef)}
              >
                Ajuste de Asas
              </Link>
              <hr className="navbar-divider" />
              <Link
                className="navbar-item"
                to="/pha"
                onClick={() => fecharDropdown(dropdownRef)}
              >
                PHA do Carro
              </Link>
              <hr className="navbar-divider" />
              <Link
                className="navbar-item"
                to="/oa-piloto"
                onClick={() => fecharDropdown(dropdownRef)}
              >
                OA do Piloto
              </Link>
              <hr className="navbar-divider" />
            </div>
          </div>
          <div ref={infoRef} className="navbar-item has-dropdown is-hoverable">
            <span className="navbar-link">Informações</span>

            <div className="navbar-dropdown">
              <Link
                className="navbar-item"
                to="/corridas"
                onClick={() => fecharDropdown(infoRef)}
              >
                Corridas
              </Link>
              <hr className="navbar-divider" />
              <Link
                className="navbar-item"
                to="/pneus"
                onClick={() => fecharDropdown(infoRef)}
              >
                Fornecedores de Pneu
              </Link>
              {/* <hr className="navbar-divider" />
              <Link
                className="navbar-item"
                to="/asas"
                onClick={() => fecharDropdown(dropdownRef)}
              >
                Ajuste de Asas
              </Link>
              <hr className="navbar-divider" />
              <Link
                className="navbar-item"
                to="/pha"
                onClick={() => fecharDropdown(dropdownRef)}
              >
                PHA do Carro
              </Link>
              <hr className="navbar-divider" />
              <Link
                className="navbar-item"
                to="/oa-piloto"
                onClick={() => fecharDropdown(dropdownRef)}
              >
                OA do Piloto
              </Link>
              <hr className="navbar-divider" />
              <Link
                className="navbar-item"
                to="/temperatura"
                onClick={() => fecharDropdown(dropdownRef)}
              >
                Temperatura Média
              </Link>  */}
            </div>
          </div>
        </div>
        <div className="navbar-end">
          <div
            ref={perfilRef}
            className="navbar-item has-dropdown is-hoverable"
          >
            <span className="navbar-link">Olá, {currentUser?.displayName}</span>
            <div className="navbar-dropdown">
              <Link
                className="navbar-item"
                to="/perfil"
                onClick={() => fecharDropdown(perfilRef)}
              >
                Ver Perfil
              </Link>
              <hr className="navbar-divider" />
              <Link
                className="navbar-item"
                to="#"
                onClick={() => setModal(true)}
              >
                Sair
              </Link>
            </div>
          </div>
          <Modal
            abrir={modal}
            confirmar={() => handleLogout()}
            setAbrir={setModal}
          />
        </div>
      </div>
    </nav>
  );
};

export default Header;
