import React, {useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {Colors} from '../../styles/Colors';
import Ionicons from 'react-native-vector-icons/Ionicons';

const AcceptedTripNotification = ({
  earnings = "₡ 3.000",
  beginLocation = 'Posición de inicio',
  destinyLocation = 'Posición de destino',
  paymentMethod = "efectivo",
  distance = '3,4 km',
  name = 'Johanna',
  onPress,
}) => {
  return (
    <TouchableOpacity onPress={onPress}>
    <View style={styles.container}>
      <View style={styles.border}>
        <Text style={styles.newTrip}>
          ¡Viaje aceptado!
        </Text>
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
        <Text style={styles.earnings}>
            {'₡'+earnings}
        </Text>
        <Text style={styles.paymentMethodBlack}>
          {name} pagará en {paymentMethod}
        </Text>
      </View>
    </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'flex-start',
    flex: 1,
    marginTop: '10%',
  },
  border: {
    width: '95%',
    marginHorizontal: 25,
    position: 'absolute',
    alignSelf: 'center',
    borderWidth: 3,
    borderRadius: 30,
    borderColor: Colors.CELESTE_PALIDO,
    backgroundColor: '#FFFFFF',
  },
  section: {
    flexDirection: 'row',
  },
  icon: {
    marginLeft: 20, 
    marginRight: 10, 
    marginTop: 10, 
  },
  newTrip: {
    alignSelf: 'center',
    textAlign: 'center',
    fontSize: 24,
    color: '#6F82A8',
    marginTop: 10,
    fontWeight: 'bold',
  },
  distanceBold: {
    textAlign: 'center',
    fontSize: 22,
    alignSelf: 'flex-start',
    color: '#6F82A8',
    fontWeight: 'bold',
    marginTop: 10, 
    marginLeft: 15, 
  },
  distance: {
    textAlign: 'center',
    fontSize: 22,
    alignSelf: 'flex-start',
    color: '#6F82A8',
    marginLeft: 10,
    marginTop: 10, 
  },
  paymentMethodBlack: {
    textAlign: 'center',
    fontSize: 18,
    alignSelf: 'center',
    color: '#000000',
    marginBottom: 15, 
  },
  location: {
    textAlign: 'center',
    fontSize: 20,
    color: Colors.AZUL_OSCURO,
    marginTop: 10,
  },
  earnings: {
    fontSize: 28,
    textAlign: 'center',
    alignSelf: 'center',
    color: '#6F82A8',
    marginVertical: 2,
    fontWeight: 'bold',
}
});

export default AcceptedTripNotification;