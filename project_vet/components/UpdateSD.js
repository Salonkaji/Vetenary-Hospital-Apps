import { Text, TextInput, View, TouchableOpacity } from "react-native";
import styles from "../styles/styles";
import Header from "./Header";
import { Ionicons } from "@expo/vector-icons";
import * as DocumentPicker from "expo-document-picker";
import Papa from "papaparse";
import * as FileSystem from "expo-file-system";
import { useState, useEffect } from "react";
import { app, db } from "../firebase.config";
import { collection, doc, setDoc } from "firebase/firestore";
import { PermissionsAndroid, Platform } from "react-native";

const UpdateSD = (props) => {
  const [file, setFile] = useState(null);
  const [csvData, setCsvData] = useState(null);

  useEffect(() => {
    if (file) {
      // Update TextInput value when selectedFile changes
      setInputValue(file.name);
    }
  }, [file]);

  const handleFilePick = async () => {
    try {
      const res = await DocumentPicker.getDocumentAsync({
        type: "text/comma-separated-values",
        copyToCacheDirectory: true,
      });
      if (res.type === "success") {
        console.log("fILE : ", res);
        setFile(res);
        const fileContent = await fetch(res.uri).then((res) => res.text());
        Papa.parse(fileContent, {
          header: true,
          skipEmptyLines: true,
          delimiter: ",",
          complete: (parsedData) => {
            console.log("Papaparse ", parsedData.data);
            setCsvData(parsedData.data);
          },
        });
      }
    } catch (error) {
      console.log("Error picking file:", error);
    }
  };

  const [inputValue, setInputValue] = useState("Choose a file");

  const handleInputChange = (text) => {
    setInputValue(text);
  };

  const handleFileUpload = async () => {
    try {
      if (file) {
        csvData.forEach(async (element) => {
          const collectionRef = collection(db, "schedule");

          const date = element.Date;
          const [month, day, year] = date.split("/");
          const docRef = doc(collectionRef, `${day}-${month}-${year}`);
          await setDoc(docRef, {
            date: `${day}-${month}-${year}`,
            email: element.email,
          });
          alert("Uploaded successfully.");
        });
      } else {
        console.log("No file selected.");
      }
    } catch (error) {
      console.log("Error uploading file:", error);
    }
  };

  return (
    <View style={styles.container}>
      <Header />
      <View>
        <Text style={styles.pageIndicatorText}>
          Update Service Distribution
        </Text>
      </View>
      <View style={styles.subContainer}>
        <TextInput
          style={[styles.inputBoxTwo, { marginVertical: 30 }]}
          value={inputValue}
          placeholder="Choose a file"
          placeholderTextColor={"gray"}
          onChangeText={handleInputChange}
        ></TextInput>
        <TouchableOpacity onPress={handleFilePick}>
          <Ionicons name="folder-outline" size={36} color="#7F2CFF" />
        </TouchableOpacity>
      </View>
      <View style={styles.subContainer}>
        <TouchableOpacity
          style={styles.buttonTypeTwo}
          onPress={handleFileUpload}
        >
          <Text style={styles.buttonTypeTwoText}>Update</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default UpdateSD;
