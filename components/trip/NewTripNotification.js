import React, { useState } from 'react';
import { StyleSheet, Text, Modal, View } from 'react-native';
import { Colors } from '../../styles/Colors';
import Ionicons from 'react-native-vector-icons/Ionicons';
import PrimaryButton from '../auth/PrimaryButton';

const NewTripNotification = ({
  earnings = "₡ 3.000",
  beginLocation = 'Posición de inicio',
  destinyLocation = 'Posición de destino',
  distance = '3,4 km',
  onPress,
  mock
}) => {
  // console.log("mock")
  // console.log(mock);
  return (
    <View style={styles.border}>
      <View style={styles.section}>
        <View style={styles.newTripSection}>
          <View>
            <Text style={styles.newTripText}>
              ¡Nuevo Viaje!
            </Text>
          </View>
          <View>
            <Text style={styles.earnings}>
              {'₡' + earnings}
            </Text>
          </View>
        </View>
      </View>
      <View style={styles.section}>
        <Ionicons
          name={'location-outline'}
          size={28}
          color={Colors.AZUL_OSCURO}
          style={styles.icon}
        />
        <Text style={styles.location}>
          {beginLocation}
        </Text>
      </View>
      <View style={styles.section}>
        <Ionicons
          name={'location-outline'}
          size={28}
          color={Colors.AZUL_OSCURO}
          style={styles.icon}
        />
        <Text style={styles.location}>
          {destinyLocation}
        </Text>
      </View>
      <View style={styles.section}>
        <Text style={styles.distanceBold}>
          Distancia:
        </Text>
        <Text style={styles.distance}>
          {distance}
        </Text>
      </View>
      <View style={styles.button}>
        <PrimaryButton text={'Información'}
          disabled={false}
          onPress={() => onPress()}>
        </PrimaryButton>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  border: {
    width: '100%',
    borderTopWidth: 2,
    borderColor: Colors.CELESTE_PALIDO,
    backgroundColor: '#FFFFFF',
    padding: '2%',
    paddingBottom: '5%', 
  },
  section: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 5,
  },
  newTripSection: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingLeft: 10,
    paddingRight: 10
  },
  newTripText: {
    fontSize: 24,
    color: Colors.AZUL_OSCURO,
    fontWeight: 'bold',
  },
  earnings: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.AZUL_OSCURO,
  },
  icon: {
    paddingLeft: 25,
    paddingRight: 10,
  },
  location: {
    textAlign: 'center',
    fontSize: 20,
    alignSelf: 'flex-start',
    color: Colors.AZUL_OSCURO,
  },
  distanceBold: {
    textAlign: 'center',
    fontSize: 22,
    alignSelf: 'flex-start',
    color: Colors.AZUL_OSCURO,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  distance: {
    textAlign: 'center',
    fontSize: 22,
    alignSelf: 'flex-start',
    color: Colors.AZUL_OSCURO,
    marginLeft: 10,
  },
  button: {
    marginTop: 5,
  },
});

export default NewTripNotification;