import InfoPista from "./InfoPista";
import InfoPneu from "./InfoPneu";

const ModalPistaPneu = ({ abrir, setAbrir, state, pista }) => {
  return (
    <div className={`modal ${abrir && "is-active"}`}>
      <div className="modal-background" onClick={() => setAbrir(false)}></div>
      <div className="modal-card">
        <section className="modal-card-body">
          {pista ? <InfoPista state={state} /> : <InfoPneu state={state} />}
        </section>
      </div>
      <button
        className="modal-close is-large"
        aria-label="close"
        onClick={() => setAbrir(false)}
      ></button>
    </div>
  );
};

export default ModalPistaPneu;
