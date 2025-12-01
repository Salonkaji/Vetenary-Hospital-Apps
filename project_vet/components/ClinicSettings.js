import React, { useContext } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  TextInput,
  ScrollView,
} from "react-native";
import Header from "./Header";
import styles from "../styles/styles";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { signOut } from "firebase/auth";
import { auth } from "../firebase.config.js";
import { VetContext } from "../vetContext";
import { useState } from "react";
import { useEffect } from "react";
import * as ImagePicker from "expo-image-picker";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { collection, doc, updateDoc } from "firebase/firestore";
import { db } from "../firebase.config.js";

const ClinicSettings = ({ navigation }) => {
  const { vet } = useContext(VetContext);
  const [user, setUser] = useState(null);
  const [image, setImage] = useState(null);

  useEffect(() => {
    vet.telephone = vet.telephone.toString();
    vet.mobile = vet.mobile.toString();
    vet.latitude = vet.latitude.toString();
    vet.longitude = vet.longitude.toString();
    setUser(vet);
  }, [vet]);

  const onLogout = async () => {
    try {
      await signOut(auth);
    } catch (e) {
      console.log(e);
    }
  };

  const selectImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [3, 3],
      quality: 1,
    });
    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const uploadImage = async () => {
    try {
      if (!image) {
        return;
      }
      const response = await fetch(image);
      const blob = await response.blob();
      const fileName = image.substring(image.lastIndexOf("/") + 1);
      try {
        const storage = getStorage();
        const storageRef = ref(storage, `clinic/${fileName}`);
        await uploadBytes(storageRef, blob).then((snapshot) => {});
        const downloadURL = await getDownloadURL(storageRef);

        const clinicDocRef = doc(db, "clinics", user.email);
        await updateDoc(clinicDocRef, { logo: downloadURL });
      } catch (error) {
        console.log("Child Error :  ", error);
      }
    } catch (error) {
      console.log("Parent error : ", error);
    }
  };
  return (
    <View style={styles.container}>
      <Header />

      <ScrollView
        style={{ flex: 1, width: 400 }}
        contentContainerStyle={{ padding: 24 }}
      >
        <View style={[styles.subContainer, { justifyContent: "center" }]}>
          <Text style={styles.pageIndicatorText}>Edit Profile</Text>
        </View>

        <View style={[styles.subContainer, { justifyContent: "center" }]}>
          <TouchableOpacity onPress={selectImage}>
            <Image style={localStyles.picture} source={{ uri: vet.logo }} />
          </TouchableOpacity>
        </View>

        <View style={styles.subContainer}>
          <TextInput
            style={styles.inputBox}
            value={user ? user.email : vet.email}
            placeholder="Name"
          />
        </View>
        <View style={styles.subContainer}>
          <TextInput
            style={styles.inputBox}
            value={user ? user.address : vet.address}
            placeholder="Address"
          />
        </View>
        <View style={styles.subContainer}>
          <TextInput
            style={styles.inputBox}
            value={user ? user.telephone : vet.telephone}
            placeholder="Telephone no"
          />
        </View>
        <View style={styles.subContainer}>
          <TextInput
            style={styles.inputBox}
            value={user ? user.mobile : vet.mobile}
            placeholder="Mobile"
          />
        </View>
        <View style={styles.subContainer}>
          <TextInput
            style={styles.inputBox}
            value={user ? user.latitude : vet.latitude}
            placeholder="Latitude"
          />
        </View>
        <View style={styles.subContainer}>
          <TextInput
            style={styles.inputBox}
            value={user ? user.longitude : vet.longitude}
            placeholder="Longitude"
          />
        </View>

        <View style={[styles.subContainer, { justifyContent: "center" }]}>
          <TouchableOpacity style={styles.buttonTypeTwo} onPress={uploadImage}>
            <Text style={styles.buttonTypeTwoText}>Update</Text>
          </TouchableOpacity>
        </View>
        <View style={{ alignSelf: "center" }}>
          <TouchableOpacity
            style={[styles.buttonTypeTwo, { backgroundColor: "red" }]}
            onPress={onLogout}
          >
            <Text style={styles.buttonTypeTwoText}>Logout</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

const localStyles = StyleSheet.create({
  picture: {
    width: 133,
    height: 127,
    justifyContent: "center",
    borderRadius: 50,
    alignContent: "center",
  },
});

export default ClinicSettings;
