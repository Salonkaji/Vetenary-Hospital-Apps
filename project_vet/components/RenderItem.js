import React, { useState } from "react";

import { View, Text, TouchableOpacity, Modal, StyleSheet } from "react-native";
import styles from "../styles/styles";

import { db } from "../firebase.config";
import {
  collection,
  query,
  getDoc,
  getDocs,
  where,
  doc,
} from "firebase/firestore";
import { acc } from "react-native-reanimated";
import { useEffect } from "react";

const RenderItem = ({ item, acceptCallback, declineCallback }) => {
  const [modalVisible, setModalVisible] = useState(false);

  const handleViewMore = () => {
    setModalVisible(!modalVisible);
  };

  const handleAccept = (item) => {
    acceptCallback(item);
  };

  const handleDecline = (item) => {
    declineCallback(item);
  };
  return (
    <View style={styles.FlatlistContainer}>
      <View style={styles.FlatlistSubContainer}>
        <Text style={localStyles.displayTextOne}>{item?.name}</Text>
        <Text style={localStyles.displayTextOne}>{item?.email}</Text>
        <TouchableOpacity onPress={() => handleViewMore()}>
          <Text style={localStyles.displayTextTwo}>View more</Text>
        </TouchableOpacity>
      </View>
      <View style={[styles.subContainer, { flex: 1 }]}>
        <TouchableOpacity
          style={styles.buttonTypeFive}
          onPress={() => handleAccept(item)}
        >
          <Text style={styles.buttonTypeTwoText}>Accept</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.buttonTypeFive, { backgroundColor: "red" }]}
          onPress={() => handleDecline(item)}
        >
          <Text style={styles.buttonTypeTwoText}>Decline</Text>
        </TouchableOpacity>
      </View>
      <Modal
        visible={modalVisible}
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={localStyles.modalContainer}>
          <View
            style={{
              flex: 1,
              justifyContent: "flex-start",
              alignItems: "flex-start",
              minWidth: "100%",
            }}
          >
            <Text style={localStyles.modalDisplayTextTwo}>Name:</Text>
            <Text style={localStyles.modalDisplayTextOne}>{item?.name}</Text>
            <Text style={localStyles.modalDisplayTextTwo}>E-mail:</Text>
            <Text style={localStyles.modalDisplayTextOne}>{item?.email}</Text>
            <Text style={localStyles.modalDisplayTextTwo}>Address:</Text>
            <Text style={localStyles.modalDisplayTextOne}>{item?.address}</Text>
            <Text style={localStyles.modalDisplayTextTwo}>Telephone:</Text>
            <Text style={localStyles.modalDisplayTextOne}>
              {item?.telephone}
            </Text>
            <Text style={localStyles.modalDisplayTextTwo}>Mobile:</Text>
            <Text style={localStyles.modalDisplayTextOne}>{item?.mobile}</Text>
            <Text style={localStyles.modalDisplayTextTwo}>Longitude:</Text>
            <Text style={localStyles.modalDisplayTextOne}>
              {item?.longitude}
            </Text>
            <Text style={localStyles.modalDisplayTextTwo}>Latitude:</Text>
            <Text style={localStyles.modalDisplayTextOne}>
              {item?.latitude}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.buttonTypeTwo}
            onPress={() => setModalVisible(false)}
          >
            <Text style={styles.buttonTypeTwoText}>Close</Text>
          </TouchableOpacity>
        </View>
      </Modal>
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

export default RenderItem;
