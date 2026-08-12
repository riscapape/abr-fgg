import { useState } from 'react';

import plnejamento from '../dados/planejamento.json';

const DBPlanejamento = () => {
  const [corrida0, setCorrida0] = useState(plnejamento);
  const [corrida1, setCorrida1] = useState(plnejamento);
  const [corrida2, setCorrida2] = useState(plnejamento);
  const [corrida3, setCorrida3] = useState(plnejamento);
  const [corrida4, setCorrida4] = useState(plnejamento);
  const [corrida5, setCorrida5] = useState(plnejamento);
  const [corrida6, setCorrida6] = useState(plnejamento);
  const [corrida7, setCorrida7] = useState(plnejamento);
  const [corrida8, setCorrida8] = useState(plnejamento);
  const [corrida9, setCorrida9] = useState(plnejamento);
  const [corrida10, setCorrida10] = useState(plnejamento);
  const [corrida11, setCorrida11] = useState(plnejamento);
  const [corrida12, setCorrida12] = useState(plnejamento);
  const [corrida13, setCorrida13] = useState(plnejamento);
  const [corrida14, setCorrida14] = useState(plnejamento);
  const [corrida15, setCorrida15] = useState(plnejamento);
  const [corrida16, setCorrida16] = useState(plnejamento);
  //const [corrida17, setCorrida17] = useState(plnejamento);

  const plan = [
    { corrida: corrida0, setCorrida: setCorrida0 },
    { corrida: corrida1, setCorrida: setCorrida1 },
    { corrida: corrida2, setCorrida: setCorrida2 },
    { corrida: corrida3, setCorrida: setCorrida3 },
    { corrida: corrida4, setCorrida: setCorrida4 },
    { corrida: corrida5, setCorrida: setCorrida5 },
    { corrida: corrida6, setCorrida: setCorrida6 },
    { corrida: corrida7, setCorrida: setCorrida7 },
    { corrida: corrida8, setCorrida: setCorrida8 },
    { corrida: corrida9, setCorrida: setCorrida9 },
    { corrida: corrida10, setCorrida: setCorrida10 },
    { corrida: corrida11, setCorrida: setCorrida11 },
    { corrida: corrida12, setCorrida: setCorrida12 },
    { corrida: corrida13, setCorrida: setCorrida13 },
    { corrida: corrida14, setCorrida: setCorrida14 },
    { corrida: corrida15, setCorrida: setCorrida15 },
    { corrida: corrida16, setCorrida: setCorrida16 },
  ];
  return { plan };
};

export default DBPlanejamento;
