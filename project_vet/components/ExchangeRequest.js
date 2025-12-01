import React, { useContext } from "react";
import { Text, TextInput, View, TouchableOpacity } from "react-native";
import { useState, useEffect } from "react";
import styles from "../styles/styles";
import Header from "./Header";
import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import {
  collection,
  addDoc,
  query,
  where,
  getDocs,
  updateDoc,
} from "firebase/firestore";
import { db, auth } from "../firebase.config";
import { VetContext } from "../vetContext";

const ExchangeRequest = (props) => {
  const [exchangeDate, setExchangeDate] = useState(null);
  const [exchangeWithDate, setExchangeWithDate] = useState(null);
  const [showExchangeDatepicker, setShowExchangeDatepicker] = useState(false);
  const [showExchangeWithDatepicker, setShowExchangeWithDatepicker] =
    useState(false);
  const [exchangeDateSelected, setExchangeDateSelected] = useState(false);
  const [exchangeWithDateSelected, setExchangeWithDateSelected] =
    useState(false);
  const [receiverEmail, setReceiverEmail] = useState(null);
  const [receiverName, setReceiverName] = useState(null);

  const { vet } = useContext(VetContext);

  useEffect(() => {
    setExchangeDate(new Date());
    setExchangeWithDate(new Date());
  }, []);

  const onChangeExchangeDate = (event, selectedDate) => {
    const currentDate = selectedDate || exchangeDate;
    setShowExchangeDatepicker(Platform.OS === "ios");
    setExchangeDate(currentDate);
    setExchangeDateSelected(true);
  };

  const onChangeExchangeWithDate = (event, selectedDate) => {
    const currentDate = selectedDate || exchangeWithDate;
    setShowExchangeWithDatepicker(Platform.OS === "ios");
    setExchangeWithDate(currentDate);
    setExchangeWithDateSelected(true);
  };

  const showExchangeDatePicker = () => {
    setShowExchangeDatepicker(true);
  };

  const showExchangeWithDatePicker = () => {
    setShowExchangeWithDatepicker(true);
  };

  const formatDate = (date) => {
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0"); // Month starts from 0, so add 1
    const year = String(date.getFullYear());
    return `${day}-${month}-${year}`;
  };

  const handleSendRequest = async () => {
    try {
      let q = query(
        collection(db, "schedule"),
        where("date", "==", formatDate(exchangeWithDate))
      );
      let querySnapshot = await getDocs(q);
      if (querySnapshot.empty) {
        console.log("No documents found with the given condition.");
        return;
      }

      querySnapshot.forEach((doc) => {
        const documentData = doc.data();
        const documentObject = { ...documentData };
        setReceiverEmail(documentObject.email);
      });

      q = query(collection(db, "clinics"), where("email", "==", receiverEmail));
      querySnapshot = await getDocs(q);
      if (querySnapshot.empty) {
        console.log("No documents found with the given condition.");
        return;
      }
      querySnapshot.forEach((doc) => {
        const documentData = doc.data();
        const documentObject = { ...documentData };
        setReceiverName(documentObject.name);
      });
    } catch (e) {
      console.log("Error fetching data: ", e);
    }

    try {
      // Generate a unique ID for the document
      const exchangeRequestRef = collection(db, "exchange-requests");

      // Add the document to Firestore with an automatically generated ID
      const docRef = await addDoc(exchangeRequestRef, {
        id: "",
        requestedByName: vet.name,
        requestedBy: vet.email,
        dateToBeExchanged: formatDate(exchangeDate),
        requestedToName: receiverName,
        requestedTo: receiverEmail,
        dateToBeExchangedWith: formatDate(exchangeWithDate),
        status: "pending",
      });
      // Update the document with the generated ID
      await updateDoc(docRef, { id: docRef.id });

      console.log(docRef.id);
    } catch (e) {
      console.log("Error adding document: ", e);
    }
  };

  return (
    <View style={styles.container}>
      <Header />
      <View>
        <Text style={styles.pageIndicatorText}>Request Exchange</Text>
      </View>
      <View style={styles.subContainer}>
        <TextInput
          style={[styles.inputBoxTwo, { marginVertical: 10 }]}
          placeholder="Date to be exchanged"
          value={exchangeDateSelected ? exchangeDate.toDateString() : ""}
          placeholderTextColor={"gray"}
        />
        <TouchableOpacity onPress={showExchangeDatePicker}>
          <Ionicons name="ios-calendar" size={36} color="#7F2CFF" />
          {showExchangeDatepicker && (
            <DateTimePicker
              value={exchangeDate || new Date()}
              mode="date"
              display="default"
              onChange={onChangeExchangeDate}
            />
          )}
        </TouchableOpacity>
      </View>
      <View style={styles.subContainer}>
        <TextInput
          style={[styles.inputBoxTwo, { marginVertical: 10 }]}
          placeholder="Date to be exchanged with"
          value={
            exchangeWithDateSelected ? exchangeWithDate.toDateString() : ""
          }
          placeholderTextColor={"gray"}
        />
        <TouchableOpacity onPress={showExchangeWithDatePicker}>
          <Ionicons name="ios-calendar" size={36} color="#7F2CFF" />
          {showExchangeWithDatepicker && (
            <DateTimePicker
              value={exchangeWithDate || new Date()}
              mode="date"
              display="default"
              onChange={onChangeExchangeWithDate}
            />
          )}
        </TouchableOpacity>
      </View>
      <View style={styles.subContainer}>
        <TouchableOpacity
          style={styles.buttonTypeTwo}
          onPress={handleSendRequest}
        >
          <Text style={styles.buttonTypeTwoText}>Send Request</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ExchangeRequest;
