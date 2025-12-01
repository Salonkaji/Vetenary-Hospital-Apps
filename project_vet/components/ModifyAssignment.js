import React, { useState, useEffect } from "react";
import {
  Text,
  TextInput,
  View,
  TouchableOpacity,
  Modal,
  FlatList,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import styles from "../styles/styles";
import Header from "./Header";
import {
  query,
  where,
  getDoc,
  collection,
  getDocs,
  updateDoc,
} from "firebase/firestore";
import { db } from "../firebase.config";
import LoadingSpinnerOverlay from "react-native-loading-spinner-overlay";

const ModifyAssignment = (props) => {
  const [date, setDate] = useState(new Date());
  const [showDatepicker, setShowDatepicker] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [selectedClinic, setSelectedClinic] = useState(null);
  const [selectedClinicName, setSelectedClinicName] = useState("");
  const [selectedDate, setSelectedDate] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [clinics, setClinics] = useState([]);

  const fetchData = async () => {
    const querySnapshot = await getDocs(collection(db, "clinics"));
    const fetchedClinics = querySnapshot.docs.map((doc) => {
      const documentData = doc.data();
      return { ...documentData };
    });
    setClinics(fetchedClinics);
    setIsLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const onChangeDate = (event, selectedDate) => {
    const currentDate = selectedDate || date;
    setShowDatepicker(Platform.OS === "ios");
    setDate(currentDate);
  };

  const showDatePicker = () => {
    setShowDatepicker(true);
  };

  const openModal = () => {
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
  };

  const selectClinic = (clinic) => {
    setSelectedClinic(clinic);
    setSelectedClinicName(clinic.name);
    closeModal();
  };

  const handleModify = async () => {
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0"); // Month starts from 0, so add 1
    const year = String(date.getFullYear());
    setSelectedDate(`${day}-${month}-${year}`);

    if (selectedClinic != null) {
      const queryRef = query(
        collection(db, "schedule"),
        where("date", "==", selectedDate)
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
        await updateDoc(docRef, { email: selectedClinic.email });
      } else {
        console.log("Document does not exist.");
      }
    } else throw new Error("No clinic selected");
  };

  return (
    <View style={styles.container}>
      <Header />
      <LoadingSpinnerOverlay visible={isLoading} />
      <View>
        <Text style={styles.pageIndicatorText}>Modify Assignment</Text>
      </View>
      <View style={styles.subContainer}>
        <Text style={styles.inputBoxTwo}>
          {selectedClinicName || "Choose a Clinic"}
        </Text>
        <TouchableOpacity onPress={openModal}>
          <Ionicons name="caret-down-outline" size={36} color="#7F2CFF" />
        </TouchableOpacity>
      </View>
      <View style={styles.subContainer}>
        <TextInput
          style={[styles.inputBoxTwo, { marginVertical: 10 }]}
          placeholder="Date"
          value={date.toDateString()}
          placeholderTextColor={"gray"}
        />
        <TouchableOpacity onPress={showDatePicker}>
          <Ionicons name="ios-calendar" size={36} color="#7F2CFF" />
          {showDatepicker && (
            <DateTimePicker
              value={date}
              mode="date"
              display="default"
              onChange={onChangeDate}
            />
          )}
        </TouchableOpacity>
      </View>
      <View style={[styles.subContainer, { paddingVertical: 20 }]}>
        <TouchableOpacity style={styles.buttonTypeTwo} onPress={handleModify}>
          <Text style={styles.buttonTypeTwoText}>Modify</Text>
        </TouchableOpacity>
      </View>

      <Modal visible={showModal} animationType="slide" transparent={true}>
        <View style={localStyles.modalContainer}>
          <View style={localStyles.modalContent}>
            <FlatList
              data={clinics}
              keyExtractor={(item) => item.email}
              renderItem={({ item }) => (
                <TouchableOpacity onPress={() => selectClinic(item)}>
                  <Text style={localStyles.modalItem}>{item.name}</Text>
                </TouchableOpacity>
              )}
            />
            <TouchableOpacity
              style={localStyles.modalCloseButton}
              onPress={closeModal}
            >
              <Text style={localStyles.modalCloseButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const localStyles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalContent: {
    backgroundColor: "white",
    borderRadius: 10,
    padding: 20,
    width: 300,
    maxHeight: 400,
  },
  modalItem: {
    fontSize: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
  },
  modalCloseButton: {
    marginTop: 20,
    alignSelf: "flex-end",
  },
  modalCloseButtonText: {
    color: "#7F2CFF",
    fontWeight: "bold",
  },
});

export default ModifyAssignment;
