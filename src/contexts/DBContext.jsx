import { createContext, useContext, useEffect, useState } from "react";
import {
  carregarCarro,
  atualizarCarro,
  salvarCarro,
  carregarPiloto,
  salvarPiloto,
  atualizarPiloto,
  carregarDados,
  salvarDados,
  atualizarDados,
} from "../firebase/db";
import { useAuth } from "./AuthContext";

import car from "../dados/carro.json";
import driver from "../dados/piloto.json";
import pistas from "../dados/pistas.json";
import pneus from "../dados/pneus.json";
import temporada from "../dados/temporada.json";
import pistaTestes from "../dados/pistaTestes.json";
import temperaturas from "../dados/temperaturas.json";
import tempeCorrida from "../dados/tempCorrida.json";
import DBTestes from "./DBTestes";
import DBPlanejamento from "./DBPlanejamento";

const DBContext = createContext();

export const useDB = () => {
  return useContext(DBContext);
};

const corridas = temporada.map((corrida) => {
  return pistas.filter((pista) => pista.nome === corrida)[0];
});

const pistaTeste = pistas.filter((pista) => pista.nome === pistaTestes)[0];

export const DBProvider = ({ children }) => {
  const inicialCarro = car;
  const inicialPiloto = driver;

  const [loading, setLoading] = useState(true);
  const [carro, setCarro] = useState(inicialCarro);
  const [piloto, setPiloto] = useState(inicialPiloto);
  const [pista, setPista] = useState(corridas[0]);
  const [pneu, setPneu] = useState(pneus[0]);
  const [temperatura, setTemperatura] = useState(temperaturas.tempCorrida);
  const [risco, setRisco] = useState(0);
  const [tempoPit, setTempoPit] = useState(25);
  const [temp, setTemp] = useState(temperaturas);
  const [pilotoSim, setPilotoSim] = useState(piloto);
  const [tempCorrida, setTempCorrida] = useState(tempeCorrida);
  const [phaTestes, setPHATestes] = useState({ p: 0, h: 0, a: 0 });

  const { currentUser } = useAuth();

  const setDados = ({
    pista,
    pneu,
    temperatura,
    risco,
    tempoPit,
    temp,
    tempCorrida,
    phaTestes,
  }) => {
    setPista(pista);
    setPneu(pneu);
    setTemperatura(temperatura);
    setRisco(risco);
    setTempoPit(tempoPit);
    setTemp(temp);
    setTempCorrida(tempCorrida);
    setPHATestes(phaTestes);
  };

  useEffect(() => {
    const get = async () => {
      setLoading(true);
      if (currentUser) {
        const getCarro = await carregarCarro(currentUser);
        if (getCarro.length) {
          setCarro({ ...getCarro[0], id: getCarro[1] });
        } else {
          const res = await salvarCarro({
            ...inicialCarro,
            userId: currentUser.uid,
          });
          if (res[0] === "success") {
            setCarro({ ...inicialCarro, userId: currentUser.uid, id: res[2] });
          }
        }

        const getPiloto = await carregarPiloto(currentUser);
        if (getPiloto.length) {
          setPiloto({ ...getPiloto[0], id: getPiloto[1] });
        } else {
          const res = await salvarPiloto({
            ...inicialPiloto,
            userId: currentUser.uid,
          });
          if (res[0] === "success") {
            setPiloto({
              ...inicialPiloto,
              userId: currentUser.uid,
              id: res[2],
            });
          }
        }
        const getDados = await carregarDados(currentUser);
        if (getDados.length) {
          if (temporada.indexOf(getDados[0].pista.nome) < 0) {
            getDados[0].pista.nome = temporada[0];
          }
          if (
            getDados[0].tempCorrida === undefined ||
            getDados[0].phaTestes === undefined
          ) {
            setDados({
              ...getDados[0],
              tempCorrida: tempeCorrida,
              phaTestes: { p: 0, h: 0, a: 0 },
            });
          } else {
            setDados(getDados[0]);
          }
        } else {
          const res = await salvarDados({
            pista: pistas[0],
            pneu: pneus[0],
            temperatura: 0,
            risco: 0,
            tempoPit: 25.0,
            temp: temperaturas,
            tempCorrida: tempeCorrida,
            phaTestes: { p: 0, h: 0, a: 0 },
            userId: currentUser.uid,
          });
          if (res[0] === "success") {
            setDados({
              pista: pistas[0],
              pneu: pneus[0],
              temperatura: 0,
              risco: 0,
              tempoPit: 25.0,
              temp: temperaturas,
              tempCorrida: tempeCorrida,
              phaTestes: { p: 0, h: 0, a: 0 },
              userId: currentUser.uid,
            });
          }
        }
      }

      setLoading(false);
    };

    get();

    return get;
  }, [currentUser, inicialCarro, inicialPiloto]);

  const value = {
    carro,
    setCarro,
    atualizarCarro,
    piloto,
    setPiloto,
    atualizarPiloto,
    pista,
    setPista,
    pneu,
    setPneu,
    temperatura,
    setTemperatura,
    risco,
    setRisco,
    tempoPit,
    setTempoPit,
    atualizarDados,
    corridas,
    pistaTeste,
    temp,
    setTemp,
    pilotoSim,
    setPilotoSim,
    tempCorrida,
    setTempCorrida,
    phaTestes,
    setPHATestes,
    ...DBTestes(),
    ...DBPlanejamento(),
  };

  return (
    <DBContext.Provider value={value}>
      {!loading && children}
    </DBContext.Provider>
  );
};
