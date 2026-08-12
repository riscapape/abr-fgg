import { useRef, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

const Perfil = () => {
  const { currentUser, mudarSenha } = useAuth();
  const [mensagem, setMensagem] = useState([]);

  const senha1Ref = useRef();
  const senha2Ref = useRef();

  const handleSubmit = (evt) => {
    evt.preventDefault();
    setMensagem([]);

    if (senha1Ref.current.value !== senha2Ref.current.value) {
      return setMensagem(['danger', 'As senhas não são iguais']);
    }

    mudarSenha(senha1Ref.current.value);
    senha1Ref.current.value = '';
    senha2Ref.current.value = '';
    return setMensagem(['success', 'Senha alterada com sucesso']);
  };

  return (
    <div className="container is-fluid pt-4 is-centered has-background-light">
      <div className="columns is-multiline is-mobile is-centered">
        <div className="column is-narrow">
          <p className="title is-5">Informações sobre o usuário:</p>
          <div className="block">
            <label className="label">Email:</label>
            <input
              type="text"
              className="input is-static"
              readOnly
              defaultValue={currentUser.email}
            />
          </div>
          <div className="block">
            <label className="label">Nome:</label>
            <input
              type="text"
              className="input is-static"
              readOnly
              defaultValue={currentUser.displayName}
            />
          </div>
          <form onSubmit={(evt) => handleSubmit(evt)}>
            <p className="title is-5">Alterar Senha:</p>
            <div className="block">
              <label className="label">Digite nova senha:</label>
              <input
                minLength="6"
                required
                ref={senha1Ref}
                type="password"
                className="input"
                defaultValue={''}
                placeholder="Digite a nova senha"
              />
            </div>
            <div className="block">
              <label className="label">Repita nova senha:</label>
              <input
                minLength="6"
                required
                ref={senha2Ref}
                type="password"
                className="input"
                defaultValue={''}
                placeholder="Repita a nova senha"
              />
            </div>
            <button className="button is-fullwidth is-success ">Salvar</button>
            {mensagem && (
              <div
                className={`notification is-${mensagem[0]} is-light has-text-centered`}
              >
                {mensagem[1]}
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default Perfil;
