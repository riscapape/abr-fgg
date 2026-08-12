import app from "../firebase";
import {
  getAuth,
  signInWithEmailAndPassword,
  updateProfile,
  updatePassword,
} from "firebase/auth";

export const auth = getAuth(app);

export const logar = (email, senha) => {
  return signInWithEmailAndPassword(auth, email, senha);
};

export const mudarNome = (nome) => {
  return updateProfile(auth.currentUser, {
    displayName: nome,
  });
};

export const mudarSenha = (senha) => {
  return updatePassword(auth.currentUser, senha);
};
