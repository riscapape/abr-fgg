const calcularPHA = (carro) => {
  const p =
    0.8 * carro.chaLvl +
    5.78 * carro.motLvl +
    0.25 * carro.asdLvl +
    0.25 * carro.astLvl +
    0.2 * carro.assLvl +
    0.3 * carro.latLvl +
    1.2 * carro.radLvl +
    3.2 * carro.camLvl +
    0 * carro.freLvl +
    0 * carro.susLvl +
    1.4 * carro.eleLvl;

  const h =
    1.8 * carro.chaLvl +
    0.6 * carro.motLvl +
    2.4 * carro.asdLvl +
    2.4 * carro.astLvl +
    1.2 * carro.assLvl +
    0.7 * carro.latLvl +
    0 * carro.radLvl +
    0.7 * carro.camLvl +
    2.0 * carro.freLvl +
    1.6 * carro.susLvl +
    0 * carro.eleLvl;

  const a =
    1.4 * carro.chaLvl +
    2.1 * carro.motLvl +
    1.2 * carro.asdLvl +
    1.2 * carro.astLvl +
    0.5 * carro.assLvl +
    0 * carro.latLvl +
    0.2 * carro.radLvl +
    4.1 * carro.camLvl +
    0 * carro.freLvl +
    1.2 * carro.susLvl +
    1.4 * carro.eleLvl;

  return { p, h, a };
};

export default calcularPHA;
