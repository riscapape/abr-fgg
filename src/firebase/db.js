import {
  getFirestore,
  collection,
  doc,
  getDocs,
  addDoc,
  setDoc,
  where,
  query,
} from 'firebase/firestore';

export const db = getFirestore();

export const carregarCarro = async (user) => {
  const res = [];
  const q = query(collection(db, 'carro'), where('userId', '==', user.uid));
  const getCarro = await getDocs(q);
  getCarro.forEach((doc) => {
    return res.push(doc.data(), doc.id);
  });
  return res;
};

export const salvarCarro = async (dados) => {
  try {
    const res = await addDoc(collection(db, 'carro'), dados);

    return ['success', 'Carro adicionado!', res.id];
  } catch (e) {
    return ['danger', 'Erro ao adicionar carro!', e];
  }
};

export const atualizarCarro = async (dados) => {
  try {
    await setDoc(doc(db, 'carro', dados.id), dados);

    return ['success', 'Carro atualizado!'];
  } catch (e) {
    return ['danger', 'Erro ao atualizar carro!', e];
  }
};

export const carregarPiloto = async (user) => {
  const res = [];
  const q = query(collection(db, 'piloto'), where('userId', '==', user.uid));
  const getCarro = await getDocs(q);
  getCarro.forEach((doc) => {
    return res.push(doc.data(), doc.id);
  });
  return res;
};

export const salvarPiloto = async (dados) => {
  try {
    const res = await addDoc(collection(db, 'piloto'), dados);

    return ['success', 'Piloto adicionado!', res.id];
  } catch (e) {
    return ['danger', 'Erro ao adicionar piloto!', e];
  }
};

export const atualizarPiloto = async (dados) => {
  try {
    await setDoc(doc(db, 'piloto', dados.id), dados);

    return ['success', 'Piloto atualizado!'];
  } catch (e) {
    return ['danger', 'Erro ao atualizar piloto!', e];
  }
};

export const carregarDados = async (user) => {
  const res = [];
  const q = query(collection(db, 'dados'), where('userId', '==', user.uid));
  const getCarro = await getDocs(q);
  getCarro.forEach((doc) => {
    return res.push(doc.data(), doc.id);
  });
  return res;
};

export const salvarDados = async (dados) => {
  try {
    const res = await addDoc(collection(db, 'dados'), dados);

    return ['success', 'Dados adicionados!', res.id];
  } catch (e) {
    return ['danger', 'Erro ao adicionar dados!', e];
  }
};

export const atualizarDados = async (dados) => {
  console.log(dados);
  dados.uid = dados.userId;
  const id = await carregarDados(dados);
  try {
    await setDoc(doc(db, 'dados', id[1]), dados);

    return ['success', 'Dados atualizados!'];
  } catch (e) {
    return ['danger', 'Erro ao atualizar dados!', e];
  }
};
