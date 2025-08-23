import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  UserCredential,
} from "firebase/auth";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { auth, db } from "../utils/firebase.browser";

export async function registerUser({
  firstName,
  lastName,
  email,
  password,
  phoneNumber,
}: {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phoneNumber: string;
}): Promise<UserCredential> {
  const userCred = await createUserWithEmailAndPassword(auth, email, password);

  await setDoc(doc(db, "users", userCred.user.uid), {
    firstName,
    lastName,
    email,
    phoneNumber,
    createdAt: serverTimestamp(),
  });

  return userCred;
}

export async function loginUser(email: string, password: string) {
  const userCred = await signInWithEmailAndPassword(auth, email, password);
  const token = await userCred.user.getIdToken();
  localStorage.setItem("nanushka_accessToken", token);
  return userCred;
}