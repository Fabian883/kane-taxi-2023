import React, { useEffect, useState, useRef } from "react";
import {
  View,
  Dimensions,
  ActivityIndicator,
  StyleSheet,
  PermissionsAndroid,
} from "react-native";
import MapView, { Marker } from "react-native-maps";
import Geolocation from "react-native-geolocation-service";
import MapViewDirections from "react-native-maps-directions";
import { Colors } from "../../styles/Colors.js";

const Map = ({ showRoute, tripDetails }) => {
  const { width, height } = Dimensions.get("window");
  const ASPECT_RATIO = width / height;
  const LATITUDE_DELTA = 0.0922;
  const LONGITUDE_DELTA = LATITUDE_DELTA * ASPECT_RATIO;
  const mapRef = useRef(null);
  const GOOGLE_MAPS_APIKEY = "AIzaSyDCTYqs_Jmm73H0IRieidmcvFFvFY0DMXM";

  const [myLocation, setMyLocation] = useState(null);

  const [customerLocation, setCustomerLocation] = useState({
    latitude: 0,
    longitude: 0,
    latitudeDelta: LATITUDE_DELTA,
    longitudeDelta: LONGITUDE_DELTA,
  });

  const [destination, setDestination] = useState({
    latitude: 0,
    longitude: 0,
    latitudeDelta: LATITUDE_DELTA,
    longitudeDelta: LONGITUDE_DELTA,
  });

  const requestLocationPermission = async () => {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        {
          title: "Permisos de ubicación",
          message: "Necesitamos acceso a tu ubicación para encontrar viajes",
          buttonNegative: "Cancel",
          buttonPositive: "OK",
        }
      );
      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        console.log("Location permission granted");
        return true;
      } else {
        console.log("Location permission denied");
        return false;
      }
    } catch (err) {
      console.warn(err);
      return false;
    }
  };

  useEffect(() => {
    let watchId;
    const result = requestLocationPermission();
    result.then((res) => {
      if (res) {
        Geolocation.getCurrentPosition(
          (position) => {
            setMyLocation({
              latitude: position.coords.latitude,
              longitude: position.coords.longitude,
              latitudeDelta: LATITUDE_DELTA,
              longitudeDelta: LONGITUDE_DELTA,
            });
          },
          (error) => {
            console.log(error.code, error.message);
          },
          { enableHighAccuracy: true, timeout: 15000 }
        );
        watchId = Geolocation.watchPosition(
          (position) => {
            setMyLocation({
              latitude: position.coords.latitude,
              longitude: position.coords.longitude,
              latitudeDelta: LATITUDE_DELTA,
              longitudeDelta: LONGITUDE_DELTA,
            });
          },
          (error) => console.log(error),
          {
            enableHighAccuracy: true,
            distanceFilter: 50,
            interval: 20000,
            showLocationDialog: true,
          }
        );
      }
    });
    return () => {
      Geolocation.clearWatch(watchId);
    };
  }, []);

  useEffect(() => {
    if (tripDetails !== null) {
      //OJO: los datos de coordenadas en tripDetails estan al reves, por eso se invierten,
      //ademas se le debe agregar el - al longitude
      setCustomerLocation({
        latitude: parseFloat(tripDetails.clientLocationLongitud),
        longitude: -parseFloat(tripDetails.clientLocationLatitud),
        latitudeDelta: LATITUDE_DELTA,
        longitudeDelta: LONGITUDE_DELTA,
      });
      setDestination({
        latitude: parseFloat(tripDetails.destinationLocationLongitud),
        longitude: -parseFloat(tripDetails.destinationLocationLatitud),
        latitudeDelta: LATITUDE_DELTA,
        longitudeDelta: LONGITUDE_DELTA,
      });
    }
  }, [tripDetails]);

  return (
    <>
      {showRoute ? (
        <View style={{ flex: 1 }}>
          <MapView
            ref={mapRef}
            style={{ flex: 1 }}
            region={customerLocation}
            showsUserLocation={true}
            followsUserLocation={true}
            scrollEnabled={true}
            zoomEnabled={true}
            rotateEnabled={true}
            pitchEnabled={true}
            showsMyLocationButton={true}
          >
            <MapViewDirections
              origin={myLocation}
              destination={customerLocation}
              apikey={GOOGLE_MAPS_APIKEY}
              language={"es"}
              region={"CR"}
              strokeWidth={5}
              strokeColor={Colors.ROSA_OSCURO}
              onReady={(result) => {
                mapRef.current.fitToCoordinates(result.coordinates, {
                  edgePadding: {
                    right: width / 20,
                    bottom: height / 20,
                    left: width / 20,
                    top: height / 20,
                  },
                });
              }}
              onError={() => {
                console.log("Error al obtener las direcciones hacia cliente");
              }}
            />
            <MapViewDirections
              origin={customerLocation}
              destination={destination}
              apikey={GOOGLE_MAPS_APIKEY}
              language={"es"}
              region={"CR"}
              strokeWidth={5}
              strokeColor={Colors.AZUL_OSCURO}
            />
            <Marker coordinate={destination} />
            <Marker
              coordinate={customerLocation}
              icon={require("../../assets/person.png")}
            />
          </MapView>
        </View>
      ) : (
        <>
          {myLocation ? (
            <View style={{ flex: 1 }}>
              <MapView
                style={{ flex: 1 }}
                region={myLocation}
                showsUserLocation={true}
                followsUserLocation={true}
                scrollEnabled={true}
                zoomEnabled={true}
                rotateEnabled={true}
                pitchEnabled={true}
                showsMyLocationButton={true}
              ></MapView>
            </View>
          ) : (
            <View style={styles.loadingSection}>
              <ActivityIndicator size={55} color={Colors.CELESTE_PALIDO} />
            </View>
          )}
        </>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  loadingSection: {
    marginVertical: "10%",
    alignSelf: "center",
    justifyContent: "center",
  },
});

export default Map;
