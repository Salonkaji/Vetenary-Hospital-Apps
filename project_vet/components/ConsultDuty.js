import {
  Text,
  TextInput,
  View,
  TouchableOpacity,
  Platform,
} from "react-native";
import { useEffect, useState } from "react";
import styles from "../styles/styles";
import Header from "./Header";
import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from "../firebase.config";

const ConsultDuty = ({ navigation }) => {
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);
  const [showFromDate, setShowFromDate] = useState(false);
  const [showToDate, setShowToDate] = useState(false);
  const [fromDateSelected, setFromDateSelected] = useState(false);
  const [toDateSelected, setToDateSelected] = useState(false);
  const [data, setData] = useState([]);

  useEffect(() => {
    setFromDate(new Date());
    setToDate(new Date());
  }, []);

  const onChangeFromDate = (event, selectedDate) => {
    const currentDate = selectedDate || fromDate;
    setShowFromDate(Platform.OS === "ios");
    setFromDate(currentDate);
    setFromDateSelected(true);
  };

  const onChangeToDate = (event, selectedDate) => {
    const currentDate = selectedDate || toDate;
    setShowToDate(Platform.OS === "ios");
    setToDate(currentDate);
    setToDateSelected(true);
  };

  const showFromDatePicker = () => {
    setShowFromDate(true);
  };

  const showToDatePicker = () => {
    setShowToDate(true);
  };

  const formatDate = (date) => {
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0"); // Month starts from 0, so add 1
    const year = String(date.getFullYear());
    return `${day}-${month}-${year}`;
  };

  const handleConsult = async () => {
    try {
      const q = query(
        collection(db, "schedule"),
        where("date", ">=", formatDate(fromDate)),
        where("date", "<=", formatDate(toDate))
      );

      const querySnapshot = await getDocs(q);
      if (querySnapshot.empty) {
        console.log("No documents found with the given condition.");
        return;
      }

      const newData = [];
      querySnapshot.forEach((doc) => {
        const documentData = doc.data();
        const documentObject = { ...documentData };
        newData.push(documentObject);
      });

      for (let i = 0; i < newData.length; i++) {
        const q = query(
          collection(db, "clinics"),
          where("email", "==", newData[i].email)
        );

        const querySnapshot = await getDocs(q);
        if (querySnapshot.empty) {
          console.log("No documents found with the given condition.");
          return;
        }

        querySnapshot.forEach((doc) => {
          const documentData = doc.data();
          const documentObject = { ...documentData };
          newData[i].name = documentObject.name;
          newData[i].telephone = documentObject.telephone;
          newData[i].mobile = documentObject.mobile;
          newData[i].logo = documentObject.logo;
        });
      }
      setData(newData);
      navigation.navigate("ClinicTabStack", {
        screen: "ViewDuties",
        params: { data: data },
      });
    } catch (e) {
      console.log("ERROR: ", e);
    }
  };

  return (
    <View style={styles.container}>
      <Header />
      <View>
        <Text style={styles.pageIndicatorText}>Consult Duty</Text>
      </View>
      <View style={styles.subContainer}>
        <TextInput
          style={[styles.inputBoxTwo, { marginVertical: 10 }]}
          placeholder="From"
          value={fromDateSelected ? fromDate.toDateString() : ""}
          placeholderTextColor={"gray"}
        ></TextInput>
        <TouchableOpacity onPress={showFromDatePicker}>
          <Ionicons name="ios-calendar" size={36} color="#7F2CFF" />
          {showFromDate && (
            <DateTimePicker
              value={fromDate || new Date()}
              mode="date"
              display="default"
              onChange={onChangeFromDate}
            />
          )}
        </TouchableOpacity>
      </View>
      <View style={styles.subContainer}>
        <TextInput
          style={[styles.inputBoxTwo, { marginVertical: 10 }]}
          placeholder="To"
          value={toDateSelected ? toDate.toDateString() : ""}
          placeholderTextColor={"gray"}
        ></TextInput>
        <TouchableOpacity onPress={showToDatePicker}>
          <Ionicons name="ios-calendar" size={36} color="#7F2CFF" />
          {showToDate && (
            <DateTimePicker
              value={toDate || new Date()}
              mode="date"
              display="default"
              onChange={onChangeToDate}
            />
          )}
        </TouchableOpacity>
      </View>
      <View style={styles.subContainer}>
        <TouchableOpacity style={styles.buttonTypeTwo} onPress={handleConsult}>
          <Text style={styles.buttonTypeTwoText}>Consult</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ConsultDuty;
