const Modal = ({ abrir, confirmar, setAbrir }) => {
  const handleSuccess = () => {
    confirmar();
    setAbrir(false);
  };

  return (
    <div className={`modal ${abrir && 'is-active'}`}>
      <div className="modal-background" onClick={() => setAbrir(false)}></div>
      <div className="modal-card column is-4">
        <header
          className="modal-card-head p-1 has-text-centered"
          style={{ border: 0 }}
        >
          <p
            className="modal-card-title m-2 is-5"
            style={{ fontSize: '1.2rem' }}
          >
            <strong>Sair do ABR-FGG</strong>
          </p>
          <button
            className="delete mr-4"
            aria-label="close"
            onClick={() => setAbrir(false)}
          ></button>
        </header>
        <section className="modal-card-body has-background-light has-text-centered">
          <p className="subtitle is-6">Deseja sair do ABR-FGG?</p>
        </section>
        <footer
          className="modal-card-foot p-2 is-justify-content-flex-end"
          style={{ border: 0 }}
        >
          <button className="button is-success" onClick={() => handleSuccess()}>
            Sim
          </button>
          <button className="button" onClick={() => setAbrir(false)}>
            Cancelar
          </button>
        </footer>
      </div>
    </div>
  );
};

export default Modal;
