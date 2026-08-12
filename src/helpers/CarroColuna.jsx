import checarMaximo from './checarMaximo';

const CarroColuna = ({
  nome,
  pre,
  carro,
  setCarro,
  desgaste,
  largo,
  editavel,
  children,
}) => {
  const options = [1, 2, 3, 4, 5, 6, 7, 8, 9];

  return (
    <tr>
      <td>{nome}</td>
      {editavel ? (
        <td className="p-0 m-0">
          <div className="select ">
            <select
              className={`${
                largo && 'width-input'
              } has-text-centered no-border`}
              defaultValue={carro[`${pre}Lvl`]}
              onChange={(evt) =>
                setCarro({
                  ...carro,
                  [`${pre}Lvl`]: parseInt(evt.target.value),
                })
              }
            >
              {options.map((option) => {
                return (
                  <option key={option} value={option}>
                    {option}
                  </option>
                );
              })}
            </select>
          </div>
        </td>
      ) : (
        <td className="has-text-centered">{carro[`${pre}Lvl`]} </td>
      )}
      {desgaste &&
        (editavel ? (
          <td className="p-0 m-0">
            <input
              className="input has-text-centered is-static has-background-white is-small"
              type="number"
              min="0"
              max="100"
              value={carro[`${pre}Wear`]}
              onChange={(evt) =>
                setCarro({
                  ...carro,
                  [`${pre}Wear`]: checarMaximo(evt),
                })
              }
              onBlur={() =>
                carro[`${pre}Wear`] === '' &&
                setCarro({
                  ...carro,
                  [`${pre}Wear`]: 0,
                })
              }
            />
          </td>
        ) : (
          <td className="has-text-centered">{carro[`${pre}Wear`]}%</td>
        ))}
      {children}
    </tr>
  );
};

export default CarroColuna;
