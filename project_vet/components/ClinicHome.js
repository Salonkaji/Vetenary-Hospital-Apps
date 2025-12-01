import React, { useContext } from "react";
import { View, Text, TouchableOpacity, ScrollView,} from "react-native";
import { StatusBar } from "expo-status-bar";
import Header from "./Header";
import styles from "../styles/styles";
import { Ionicons } from "@expo/vector-icons";
import { VetContext } from "../vetContext";
import { useState } from "react";
import { useEffect } from "react";

const ClinicHome = ({ navigation }) => {
  const { vet } = useContext(VetContext);
  const [user, setUser] = useState(null);

  useEffect(() => {
    setUser(vet);
  }, [vet]);

  let isAdmin = vet.type == "admin";

  return (
    <View style={styles.container}>
      <StatusBar style="auto" hidden={true} />
      <Header />
      <ScrollView
        style={{ flex: 1, width: "100%"}}
        contentContainerStyle={{ alignItems:"center"}}
      >
      <View style={styles.subContainer}>
        {isAdmin && (
          <TouchableOpacity
            style={styles.buttonTypeThree}
            onPress={() =>
              navigation.navigate("ClinicTabStack", { screen: "UpdateSD" })
            }
          >
            <Ionicons name="ios-sync" size={32} color="#7F2CFF" />
            <Text style={styles.buttonTypeThreeText}>
              Upload Service Distribution
            </Text>
          </TouchableOpacity>
        )}
      </View>
      <View style={styles.subContainer}>
        <TouchableOpacity
          style={styles.buttonTypeThree}
          onPress={() =>
            navigation.navigate("ClinicTabStack", { screen: "DownloadSD" })
          }
        >
          <Ionicons name="ios-cloud-download" size={32} color="#7F2CFF" />
          <Text style={styles.buttonTypeThreeText}>
            Download Service Distribution
          </Text>
        </TouchableOpacity>
      </View>
      <View style={styles.subContainer}>
        <TouchableOpacity
          style={styles.buttonTypeThree}
          onPress={() =>
            navigation.navigate("ClinicTabStack", { screen: "ConsultDuty" })
          }
        >
          <Ionicons name="search-circle-sharp" size={32} color="#7F2CFF" />
          <Text style={styles.buttonTypeThreeText}>Consult Duty</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.subContainer}>
        {isAdmin && (
          <TouchableOpacity
            style={styles.buttonTypeThree}
            onPress={() =>
              navigation.navigate("ClinicTabStack", {
                screen: "ModifyAssignment",
              })
            }
          >
            <Ionicons name="build" size={32} color="#7F2CFF" />
            <Text style={styles.buttonTypeThreeText}>Modify Assignment</Text>
          </TouchableOpacity>
        )}
      </View>
      <View style={styles.subContainer}>
        {isAdmin && (
          <TouchableOpacity
            style={styles.buttonTypeThree}
            onPress={() =>
              navigation.navigate("ClinicTabStack", {
                screen: "RegistrationRequest",
              })
            }
          >
            <Ionicons name="ios-add-circle" size={32} color="#7F2CFF" />
            <Text style={styles.buttonTypeThreeText}>Admit Clinic</Text>
          </TouchableOpacity>
        )}
      </View>
      <View style={styles.subContainer}>
        <TouchableOpacity
          style={styles.buttonTypeThree}
          onPress={() =>
            navigation.navigate("ClinicTabStack", { screen: "IncomingRequest" })
          }
        >
          <Ionicons name="ios-arrow-down-sharp" size={32} color="#7F2CFF" />
          <Text style={styles.buttonTypeThreeText}>Incoming Request</Text>
        </TouchableOpacity>
        </View>
        <View style={styles.subContainer}>
        <TouchableOpacity
          style={styles.buttonTypeThree}
          onPress={() =>
            navigation.navigate("ClinicTabStack", { screen: "OutgoingRequest" })
          }
        >
          <Ionicons name="ios-arrow-up-sharp" size={32} color="#7F2CFF" />
          <Text style={styles.buttonTypeThreeText}>Outgoing Request</Text>
        </TouchableOpacity>
        </View>
      <View style={styles.subContainer}>
        <TouchableOpacity
          style={styles.buttonTypeThree}
          onPress={() =>
            navigation.navigate("ClinicTabStack", { screen: "ExchangeRequest" })
          }
        >
          <Ionicons name="ios-swap-horizontal" size={32} color="#7F2CFF" />
          <Text style={styles.buttonTypeThreeText}>Request Exchange</Text>
        </TouchableOpacity>
      </View>
      </ScrollView>
    </View>
  );
};

export default ClinicHome;
