import { useState } from 'react';

import plan from '../dados/planejamentoDados.json';
import carro from '../dados/carro.json';
import asas from '../dados/asas.json';

const DBTestes = () => {
  const [tempTestes, setTempTestes] = useState(0);
  const [voltasStint, setVoltasStint] = useState(0);
  const [climaTestes, setClimaTestes] = useState('seco');
  const [wing, setWing] = useState(0);
  const [planejamento, setPlanejamento] = useState(plan);
  const [carroSimulado, setCarroSimulado] = useState(carro);
  const [pits, setPits] = useState(0);
  const [composto, setComposto] = useState('');
  const [estrategia, setEstrategia] = useState();
  const [asa, setAsa] = useState(asas);
  const [estrategias, setEstrategias] = useState([]);
  const [boosts, setBoosts] = useState([0, 0, 0, 0, 0, 0, 0, 0]);
  const [stint, setStint] = useState({});
  const [voltasTeste, setVoltasTeste] = useState({
    s1: 0,
    s2: 0,
    s3: 0,
    s4: 0,
    s5: 0,
    s6: 0,
    s7: 0,
    s8: 0,
    s9: 0,
    s10: 0,
  });

  return {
    tempTestes,
    setTempTestes,
    voltasStint,
    setVoltasStint,
    climaTestes,
    setClimaTestes,
    voltasTeste,
    setVoltasTeste,
    wing,
    setWing,
    planejamento,
    setPlanejamento,
    carroSimulado,
    setCarroSimulado,
    pits,
    setPits,
    composto,
    setComposto,
    boosts,
    setBoosts,
    stint,
    setStint,
    estrategia,
    setEstrategia,
    estrategias,
    setEstrategias,
    asa,
    setAsa,
  };
};

export default DBTestes;
