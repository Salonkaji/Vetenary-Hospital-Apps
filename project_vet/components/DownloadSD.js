import { Text, TextInput, View, TouchableOpacity } from "react-native";
import styles from "../styles/styles";
import Header from "./Header";
import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import * as FileSystem from "expo-file-system";
import { collection, getDoc, query, where, getDocs } from "firebase/firestore";
import { db } from "../firebase.config";
import LoadingSpinnerOverlay from "react-native-loading-spinner-overlay";
import { useState, useEffect } from "react";
import * as Sharing from "expo-sharing";
import Papa from "papaparse";

const DownloadSD = (props) => {
  const [date1, setDateOne] = useState(new Date());
  const [date2, setDateTwo] = useState(new Date());
  const [dateOneSelected, setDateOneSelected] = useState(false);
  const [dateTwoSelected, setDateTwoSelected] = useState(false);
  const [showDateOne, setShowDateOne] = useState(false);
  const [showDateTwo, setShowDateTwo] = useState(false);
  const [file, setFile] = useState(null);
  const [data, setData] = useState(null);

  const onDateOne = (event, selectedDate) => {
    const currentDate = selectedDate || date1;
    setShowDateOne(Platform.OS === "ios");
    setDateOne(currentDate);
    setDateOneSelected(true);
  };

  const onDateTwo = (event, selectedDate) => {
    const currentDate = selectedDate || date2;
    setShowDateTwo(Platform.OS === "ios");
    setDateTwo(currentDate);
    setDateTwoSelected(true);
  };

  const showDatePickerOne = () => {
    setShowDateOne(true);
    setShowDateTwo(false); // Close the other date picker
  };

  const showDatePickerTwo = () => {
    setShowDateTwo(true);
    setShowDateOne(false); // Close the other date picker
  };

  const formatDate = (date) => {
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0"); // Month starts from 0, so add 1
    const year = String(date.getFullYear());
    return `${day}-${month}-${year}`;
  };

  const unparseData = (arr) => {
    const headers = ["Date", "email"];
    const unparse_data = Papa.unparse({
      data: [
        headers,
        ...arr.map((item) => headers.map((header) => item[header])),
      ],
    });
    return unparse_data;
  };

  const generateFile = async () => {
    let directoryUri = FileSystem.documentDirectory;
    let fileUri = directoryUri + "service-schedule.csv";
    let data = await onDownload();
    if (data) {
      await FileSystem.writeAsStringAsync(fileUri, data, {
        encoding: FileSystem.EncodingType.UTF8,
      });
      await shareFile(fileUri);
    }
  };

  const shareFile = async (fileUri) => {
    try {
      const options = {
        mimeType: "text/comma-separated-values",
        dialogTitle: "Share CSV",
        UTI: "public.comma-separated-values-text",
      };
      await Sharing.shareAsync(fileUri, options);
    } catch (error) {
      console.log(error);
    }
  };

  const onDownload = async () => {
    try {
      const q = query(
        collection(db, "schedule"),
        where("date", ">=", formatDate(date1)),
        where("date", "<=", formatDate(date2))
      );
      const querySnapshot = await getDocs(q);
      if (querySnapshot.empty) {
        console.log("No documents found with the given condition.");
        return null;
      }

      const newData = [];
      querySnapshot.forEach((doc) => {
        const documentData = doc.data();
        const documentObject = { ...documentData };
        newData.push(documentObject);
      });
      setData(newData);
      console.log(newData);
      const unparsedData = unparseData(newData);
      return unparsedData;
    } catch (error) {
      console.error(error);
      return null;
    }
  };

  return (
    <View style={styles.container}>
      <Header />
      <View>
        <Text style={styles.pageIndicatorText}>
          Download Service Distribution
        </Text>
      </View>
      <View style={styles.subContainer}>
        <TextInput
          style={[styles.inputBoxTwo, { marginVertical: 10 }]}
          placeholder="From"
          value={dateOneSelected ? date1.toString() : ""}
          placeholderTextColor={"gray"}
        ></TextInput>
        <TouchableOpacity onPress={showDatePickerOne}>
          <Ionicons name="ios-calendar" size={36} color="#7F2CFF" />
        </TouchableOpacity>
      </View>
      {showDateOne && (
        <DateTimePicker
          value={date1 || new Date()}
          mode="date"
          display="default"
          onChange={onDateOne}
        />
      )}
      <View style={styles.subContainer}>
        <TextInput
          style={[styles.inputBoxTwo, { marginVertical: 10 }]}
          placeholder="To"
          value={dateTwoSelected ? date2.toString() : ""}
          placeholderTextColor={"gray"}
        ></TextInput>
        <TouchableOpacity onPress={showDatePickerTwo}>
          <Ionicons name="ios-calendar" size={36} color="#7F2CFF" />
        </TouchableOpacity>
      </View>
      {showDateTwo && (
        <DateTimePicker
          value={date2 || new Date()}
          mode="date"
          display="default"
          onChange={onDateTwo}
        />
      )}
      <View style={styles.subContainer}>
        <TouchableOpacity style={styles.buttonTypeTwo} onPress={generateFile}>
          <Text style={styles.buttonTypeTwoText}>Share</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default DownloadSD;
