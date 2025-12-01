import React, { useState, useEffect } from "react";
import { StyleSheet, View, FlatList } from "react-native";
import RenderItem from "./RenderItem";
import styles from "../styles/styles";
import Header from "./Header";
import {
  collection,
  query,
  where,
  getDoc,
  getDocs,
  doc,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import { db, auth } from "../firebase.config";
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
} from "firebase/auth";
import LoadingSpinnerOverlay from "react-native-loading-spinner-overlay";

const RegistrationRequest = () => {
  const [selectedItem, setSelectedItem] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [dataCollected, setDataCollected] = useState(false);
  const [data, setData] = useState([]);

  const [clinicName, setClinicName] = useState("");
  const [clinicEmail, setClinicEmail] = useState("");
  const [clinicAddress, setClinicAddress] = useState("");
  const [clinicTelephone, setClinicTelephone] = useState(0);
  const [clinicMobile, setClinicMobile] = useState(0);
  const [clinicPassword, setClinicPassword] = useState("");
  const [longitude, setLongitude] = useState(0);
  const [latitude, setLatitude] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const q = query(
          collection(db, "registration-requests"),
          where("status", "==", "pending")
        );
        const querySnapshot = await getDocs(q);
        if (querySnapshot.empty) {
          console.log("No documents found with the given condition.");
          return;
        }

        const newData = [];
        querySnapshot.forEach((doc) => {
          const documentData = doc.data();
          newData.push(documentData);
        });
        setData(newData);
        setDataCollected(true);
      } catch (error) {
        console.log("Error fetching data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleAccept = async (item) => {
    try {
      if (!!item) {
        const queryRef = query(
          collection(db, "registration-requests"),
          where("email", "==", item.email)
        );

        const querySnapshot = await getDocs(queryRef);
        if (querySnapshot.empty) {
          console.log("No document found with the given parameter.");
          return;
        }

        const docRef = querySnapshot.docs[0].ref;
        console.log(docRef);

        // Check if the document exists before updating
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setClinicEmail(item.email);
          setClinicAddress(item.address);
          setClinicMobile(item.mobile);
          setClinicTelephone(item.telephone);
          setClinicName(item.name);
          setClinicPassword(item.password);
          setLongitude(item.longitude);
          setLatitude(item.latitude);

          const userDocRef = doc(db, "registration-requests", item.email);
          console.log(userDocRef);
          await updateDoc(userDocRef, { status: "accepted" });

          const newData = data.filter((d) => {
            if (d.email !== item.email) {
              return d;
            }
          });
          setData(newData);
        } else {
          console.log("Document does not exist.");
        }
      }
    } catch (e) {
      console.log("handle error", e);
    }
  };

  useEffect(() => {
    (async () => {
      try {
        if (clinicEmail && clinicPassword) {
          const userCredential = await createUserWithEmailAndPassword(
            auth,
            clinicEmail,
            clinicPassword
          );
          sendEmailVerification(userCredential.user);

          const docRef = doc(db, "clinics", clinicEmail);
          await setDoc(docRef, {
            name: clinicName,
            email: clinicEmail,
            address: clinicAddress,
            telephone: parseInt(clinicTelephone),
            mobile: parseInt(clinicMobile),
            longitude: parseInt(longitude),
            latitude: parseInt(latitude),
            type: "clinic",
          });

          console.log("registed");
        }
      } catch (e) {}
    })();
  }, [clinicEmail, clinicPassword]);

  const handleDecline = async (item) => {
    const queryRef = query(
      collection(db, "registration-requests"),
      where("email", "==", item.email)
    );

    const querySnapshot = await getDocs(queryRef);
    if (querySnapshot.empty) {
      console.log("No document found with the given parameter.");
      return;
    }

    const docRef = querySnapshot.docs[0].ref;

    // Check if the document exists before updating
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      console.log(item.name);
      await updateDoc(docRef, { status: "declined" });

      // Remove the accepted item from the data state array
      setData((prevData) => prevData.filter((d) => d.email !== item.email));
    } else {
      console.log("Document does not exist.");
    }
  };

  return (
    <View style={styles.container}>
      <Header />
      <LoadingSpinnerOverlay visible={isLoading} />
      {dataCollected && (
        <>
          <View style={{ flex: 1 }}>
            <FlatList
              data={data}
              renderItem={({ item }) => (
                <RenderItem
                  acceptCallback={handleAccept}
                  declineCallback={handleDecline}
                  item={item}
                />
              )}
              keyExtractor={(item) => item.email}
            />
          </View>
        </>
      )}
    </View>
  );
};

const localStyles = StyleSheet.create({
  displayTextOne: {
    flex: 1,
    fontSize: 18,
    fontWeight: "bold",
    margin: 10,
  },

  displayTextTwo: {
    fontWeight: "bold",
    color: "gray",
    margin: 10,
    marginBottom: 15,
  },

  modalDisplayTextOne: {
    flex: 1,
    fontSize: 18,
    fontWeight: "bold",
    margin: 5,
  },

  modalDisplayTextTwo: {
    fontWeight: "bold",
    color: "gray",
    margin: 5,
    marginBottom: 7,
  },

  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "white",
    padding: 20,
    minWidth: "100%",
  },
});

export default RegistrationRequest;
