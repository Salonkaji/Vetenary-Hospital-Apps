import React, { useEffect, useState } from "react";
import {
  ImageBackground,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
} from "react-native";
import styles from "../styles/styles";
import { Ionicons } from "@expo/vector-icons";
import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from "../firebase.config";
import LoadingSpinnerOverlay from "react-native-loading-spinner-overlay";
import { Linking } from "react-native";
import * as ImagePicker from "expo-image-picker";

const today = () => {
  const today = new Date();
  const day = String(today.getDate()).padStart(2, "0");
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const year = today.getFullYear();

  return `${day}-${month}-${year}`;
};

const HomeScreen = ({ navigation }) => {
  const [clinic, setClinic] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [image, setImage] = useState(null); // Add state variable for the image URI

  useEffect(() => {
    const fetchData = async () => {
      let clinicEmail;
      let clinicData = {};

      try {
        let q = query(collection(db, "schedule"), where("date", "==", today()));
        let querySnapshot = await getDocs(q);
        if (querySnapshot.empty) {
          console.log("No documents found with the given condition.");
          return;
        }

        querySnapshot.forEach((doc) => {
          const documentData = doc.data();
          const documentObject = { ...documentData };
          clinicEmail = documentObject.email;
        });

        q = query(collection(db, "clinics"), where("email", "==", clinicEmail));
        querySnapshot = await getDocs(q);
        if (querySnapshot.empty) {
          console.log("Error! clinic not found.");
          return;
        }

        querySnapshot.forEach((doc) => {
          const documentData = doc.data();
          clinicData = { ...documentData };
        });

        setClinic(clinicData);
      } catch (error) {
        console.log("Error fetching data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const makePhoneCall = (phoneNumber) => {
    Linking.openURL(`tel:${phoneNumber}`);
  };

  const pickImage = async () => {
    const permissionResult =
      await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissionResult.granted) {
      console.log("Permission to access camera roll denied");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.cancelled) {
      setImage(result.uri);
    }
  };

  return (
    <View style={styles.container}>
      <LoadingSpinnerOverlay visible={isLoading} />
      {clinic ? (
        <>
          <View style={[styles.subContainer, { justifyContent: "center" }]}>
            <ImageBackground
              source={{ uri: clinic.logo }}
              resizeMode="cover"
              style={localStyles.picture1}
            ></ImageBackground>
          </View>

          <View style={[styles.container, { paddingHorizontal: 10 }]}>
            <View
              style={{
                flex: 1,
                borderColor: "#7F2CFF",
                borderWidth: 3,
                minWidth: "100%",
              }}
            >
              <View
                style={[
                  styles.FlatlistSubContainer,
                  { flex: 1, padding: 10, marginBottom: 0 },
                ]}
              >
                <Text style={styles.FlatlistIdentifierText}>Name:</Text>
                <Text style={styles.FlatlistInfoText}>{clinic.name}</Text>
              </View>
              <View
                style={[
                  styles.FlatlistSubContainer,
                  { flex: 1, padding: 10, marginBottom: 0 },
                ]}
              >
                <Text style={styles.FlatlistIdentifierText}>Email:</Text>
                <Text style={styles.FlatlistInfoText}>{clinic.email}</Text>
              </View>
              <View
                style={[
                  styles.FlatlistSubContainer,
                  {
                    flex: 1,
                    padding: 10,
                    marginBottom: 0,
                    flexDirection: "row",
                  },
                ]}
              >
                <View style={{ flex: 3 }}>
                  <Text style={styles.FlatlistIdentifierText}>Telephone:</Text>
                  <Text style={styles.FlatlistInfoText}>
                    {clinic.telephone}
                  </Text>
                </View>
                <View
                  style={{
                    flex: 1,
                    justifyContent: "center",
                    alignItems: "flex-end",
                  }}
                >
                  <TouchableOpacity>
                    <Ionicons
                      name="call"
                      size={36}
                      color={"green"}
                      onPress={() => makePhoneCall(clinic.telephone)}
                    />
                  </TouchableOpacity>
                </View>
              </View>
              <View
                style={[
                  styles.FlatlistSubContainer,
                  {
                    flex: 1,
                    padding: 10,
                    marginBottom: 0,
                    flexDirection: "row",
                  },
                ]}
              >
                <View style={{ flex: 3 }}>
                  <Text style={styles.FlatlistIdentifierText}>Mobile:</Text>
                  <Text style={styles.FlatlistInfoText}>{clinic.mobile}</Text>
                </View>
                <View
                  style={{
                    flex: 1,
                    justifyContent: "center",
                    alignItems: "flex-end",
                  }}
                >
                  <TouchableOpacity>
                    <Ionicons
                      name="call"
                      size={36}
                      color={"green"}
                      onPress={() => makePhoneCall(clinic.mobile)}
                    />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
          <View style={styles.subContainer}>
            <View
              style={[
                styles.subContainer,
                { justifyContent: "center" },
                { marginTop: 20 },
              ]}
            >
              <TouchableOpacity
                style={[styles.buttonTypeTwo, { width: 300 }]}
                onPress={() => navigation.navigate("GpsScreen")}
              >
                <Text style={styles.buttonTypeTwoText}>View On Map</Text>
              </TouchableOpacity>
            </View>
          </View>
        </>
      ) : null}
    </View>
  );
};

const localStyles = StyleSheet.create({
  picture1: {
    width: 412,
    height: 250,
    justifyContent: "center",
    alignContent: "center",
  },

  picture2: {
    width: 90,
    height: 70,
    marginBottom: 85,
  },

  homescreen_infotext1: {
    color: "#A2A2A2",
    paddingBottom: 30,
  },
  homescreen_infotext2: {
    color: "#000000",
    fontSize: 24,
    fontWeight: "bold",
  },
});

export default HomeScreen;
