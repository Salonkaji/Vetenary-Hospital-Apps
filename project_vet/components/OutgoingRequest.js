import React, { useContext } from "react";
import { Text, View, FlatList, Image } from "react-native";
import styles from "../styles/styles";
import Header from "./Header";
import { Ionicons } from "@expo/vector-icons";
import {
  collection,
  query,
  where,
  getDocs,
  getDoc,
  updateDoc,
} from "firebase/firestore";
import { db } from "../firebase.config";
import LoadingSpinnerOverlay from "react-native-loading-spinner-overlay";
import { useState, useEffect } from "react";
import { VetContext } from "../vetContext";

const OutgoingRequest = (props) => {
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState([]);
  const [dataCollected, setDataCollected] = useState(false);
  const { vet } = useContext(VetContext);

  const fetchData = async () => {
    try {
      const q = query(
        collection(db, "exchange-requests"),
        where("requestedBy", "==", vet.email) /////////!!!!!!!!!!!!!!!!placeholderemail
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
      setData(newData);
      setDataCollected(true);
    } catch (error) {
      console.log("Error fetching data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const renderItem = ({ item }) => {
    return (
      <View style={styles.container}>
        <View style={styles.FlatlistContainer}>
          <View
            style={{
              flex: 4,
              minWidth: "100%",
              borderWidth: 1,
              borderColor: "gray",
              padding: 10,
            }}
          >
            <View style={{ flex: 1, flexDirection: "row" }}>
              <View style={{ flex: 2 }}>
                <Image
                  source={{ uri: vet.logo }}
                  style={[styles.FlatlistImage]}
                />
              </View>
              <View style={{ flex: 4 }}>
                <Text style={styles.FlatlistIdentifierText}>Requested By:</Text>
                <Text style={styles.FlatlistInfoText}>
                  {item.requestedByName}
                </Text>
                <Text style={styles.FlatlistInfoText}>{item.requestedBy}</Text>
                <Text style={styles.FlatlistInfoText}>
                  {item.dateToBeExchanged}
                </Text>
              </View>
            </View>
            <View
              style={{
                alignItems: "center",
                justifyContent: "center",
                height: 80,
              }}
            >
              <Ionicons
                name="md-swap-horizontal-outline"
                size={36}
                color={"black"}
              />
            </View>

            <View
              style={{
                flex: 1,
                flexDirection: "row",
                justifyContent: "center",
              }}
            >
              <View style={{ flex: 4, alignItems: "flex-end" }}>
                <Text style={styles.FlatlistIdentifierText}>Requested To:</Text>
                <Text style={styles.FlatlistInfoText}>
                  {item.requestedToName}
                </Text>
                <Text style={styles.FlatlistInfoText}>{item.requestedTo}</Text>
                <Text style={styles.FlatlistInfoText}>
                  {item.dateToBeExchangedWith}
                </Text>
              </View>

              <View style={{ flex: 2 }}>
                <Image
                  source={{ uri: item.logo }}
                  style={[styles.FlatlistImage, { width: 100, height: 100 }]}
                />
              </View>
            </View>
          </View>
          <View
            style={{
              flex: 1,
              width: "100%",
              padding: 10,
              flexDirection: "row",
            }}
          >
            <View style={{ flex: 1 }}>
              <Text style={styles.FlatlistIdentifierText}>Status: </Text>
            </View>
            <View style={{ flex: 3 }}>
              <Text>{item.status}</Text>
            </View>
          </View>
        </View>
      </View>
    );
  };
  return (
    <View style={styles.container}>
      <Header />
      <LoadingSpinnerOverlay visible={isLoading} />
      {dataCollected && (
        <View style={{ flex: 1 }}>
          <FlatList
            data={data}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
          />
        </View>
      )}
    </View>
  );
};

export default OutgoingRequest;
