import { useEffect, useRef, useState } from 'react';
import { useHistory } from 'react-router';
import { useAuth } from '../contexts/AuthContext';

const Login = () => {
  const { login, currentUser } = useAuth();
  const history = useHistory();

  useEffect(() => {
    if (currentUser) history.push('/');
  }, [currentUser, history]);

  const [erro, setErro] = useState('');

  const emailRef = useRef();
  const senhaRef = useRef();

  const handleSubmit = async (evt) => {
    evt.preventDefault();
    setErro('');
    try {
      await login(emailRef.current.value, senhaRef.current.value);
      history.push('/');
    } catch (error) {
      setErro('Email ou Senha inválidos.');
    }
  };

  return (
    <section className="hero is-fullheight login-no-header">
      <div className="hero-body mx-auto">
        <div className="card p-6">
          <form onSubmit={(evt) => handleSubmit(evt)}>
            <h1 className="title is-3 has-text-centered has-text-success-dark mb-2">
              ABR-FGG
            </h1>
            <br />
            <h3 className="subtitle is-5 has-text-centered has-text-success-dark">
              Entrar
            </h3>
            <div className="field is-horizontal">
              <div className="field-label is-medium">
                <label className="label has-text-success-dark">Email:</label>
              </div>
              <div className="field-body">
                <div className="field">
                  <p className="control">
                    <input
                      ref={emailRef}
                      className="input is-success"
                      type="email"
                      placeholder="teste@exemplo.com"
                      autoComplete="email"
                      required
                    />
                  </p>
                </div>
              </div>
            </div>
            <div className="field is-horizontal">
              <div className="field-label is-medium">
                <label className="label has-text-success-dark">Senha:</label>
              </div>
              <div className="field-body">
                <div className="field">
                  <p className="control">
                    <input
                      ref={senhaRef}
                      className="input is-success"
                      type="password"
                      placeholder="**********"
                      autoComplete="senha"
                      required
                    />
                  </p>
                </div>
              </div>
            </div>
            <br />
            <button
              className="button is-block is-fullwidth is-success"
              type="submit"
            >
              Entrar
            </button>
          </form>
          <br />
          {/* <nav className="level">
            <div className="level-item has-text-centered">
              <div>
                <a href="#">Forgot Password?</a>
              </div>
            </div>
            <div className="level-item has-text-centered">
              <div>
                <a href="#">Create an Account</a>
              </div>
            </div>
          </nav> */}
          {erro && (
            <div className="notification is-danger is-light has-text-centered">
              {erro}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Login;
