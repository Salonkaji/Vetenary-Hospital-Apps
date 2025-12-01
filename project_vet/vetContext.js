import React, { useState, useEffect, createContext } from "react";
import { auth, db } from "./firebase.config";
import { collection, doc, getDoc } from "firebase/firestore";

export const VetContext = createContext();
export const VetContextProvider = ({ children }) => {
  const [vet, setVet] = useState({
    name: "",
    email: "",
    address: "",
    telephone: "",
    mobile: "",
    longitude: "",
    latitude: "",
    logo: "",
    type: "",
  });
  const fetchVetByEmail = async () => {
    try {
      if (auth.currentUser) {
        const email = auth.currentUser.email;
        if (auth.currentUser.emailVerified) {
          const collectionRef = collection(db, "clinics");
          const docRef = doc(collectionRef, email);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            setVet(docSnap.data());
          }
        }
      }
    } catch (e) {
      console.log(e);
    }
  };
  useEffect(() => {
    (async () => await fetchVetByEmail())();
  }, []);
  return <VetContext.Provider value={{ vet }}>{children}</VetContext.Provider>;
};
