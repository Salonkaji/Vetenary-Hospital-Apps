import React, { useEffect, useState } from "react";
import { StyleSheet, View, Button, Text } from "react-native";
import * as Location from "expo-location";
import MapView, { Marker, Polyline } from "react-native-maps";
import Header from "./Header";
import styles from "../styles/styles";

const GpsScreen = () => {
  const [currentLocation, setCurrentLocation] = useState(null);
  const [temporaryCoordinates, setTemporaryCoordinates] = useState(null);

  useEffect(() => {
    // Get current location
    getCurrentLocation();
  }, []);

  const getCurrentLocation = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        console.log("Permission to access location was denied");
        return;
      }

      const location = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = location.coords;
      setCurrentLocation({ latitude, longitude });
    } catch (error) {
      console.log("Error getting current location:", error);
    }
  };

  const handleSetTemporaryCoordinates = () => {
    // Set temporary coordinates here (example values)
    const temporaryData = {
      latitude: 41.799857, // Example latitude value
      longitude: -6.770603, // Example longitude value
    };
    setTemporaryCoordinates(temporaryData);
  };

  return (
    <View style={maps.container}>
      <Header />
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: currentLocation ? currentLocation.latitude : 0,
          longitude: currentLocation ? currentLocation.longitude : 0,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        }}
      >
        {currentLocation && (
          <Marker
            coordinate={{
              latitude: currentLocation.latitude,
              longitude: currentLocation.longitude,
            }}
            title="Current Location"
          />
        )}

        {temporaryCoordinates && (
          <Marker
            coordinate={{
              latitude: temporaryCoordinates.latitude,
              longitude: temporaryCoordinates.longitude,
            }}
            title="Temporary Location"
          />
        )}

        {currentLocation && temporaryCoordinates && (
          <Polyline
            coordinates={[
              {
                latitude: currentLocation.latitude,
                longitude: currentLocation.longitude,
              },
              {
                latitude: temporaryCoordinates.latitude,
                longitude: temporaryCoordinates.longitude,
              },
            ]}
            strokeColor="#7F2CFF"
            strokeWidth={2}
          />
        )}
      </MapView>

      <View style={maps.buttonContainer}>
        <Button
          title="Set Temporary Location"
          onPress={handleSetTemporaryCoordinates}
        />
      </View>
    </View>
  );
};

const maps = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  map: {
    flex: 1,
    width: "100%",
  },
  buttonContainer: {
    padding: 10,
  },
});

export default GpsScreen;
