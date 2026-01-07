import React, {useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {Colors} from '../../styles/Colors';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Icon } from '@rneui/themed';
import PrimaryButton from '../auth/PrimaryButton';

const TripFinalDetails = ({
  tripDetails,
  beginLocation = 'Posición de inicio',
  destinyLocation = 'Posición de destino',
  name = 'Nombre cliente',
  rating = '4.3',
  distance = '3,4 km', // TODO: Comprobar que esta info no se necesite aquí
  cost = '₡1000',
  earnings = '₡500',
  paymentMethod = 'Efectivo',
  onPress,
  onPress2
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.border}>
        <Text style={styles.newTrip}>
          Viaje Finalizado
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
        <View style={styles.containerIconPerson}>
            <Icon name='person' size={80} type='material' color={Colors.AZUL_OSCURO} />
            <View style={{ flexDirection: 'column' }}>
              <View >
                  <Text style={styles.clientNameText}>
                    {name}
                  </Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'flex-end' }}>
                  <Icon name='star' size={30} type='material' color={Colors.ROSA_OSCURO} />
                  <Text style={styles.ratingText}>
                    {rating}
                  </Text>
              </View>
            </View>
        </View>
        <View style={styles.sectionTop}>
          <View style={styles.sectionMoney}>
            <Text style={styles.earningsBold}>
              Ganancia:
            </Text>
            <Text style={styles.distance}>
              {'₡'+earnings}
            </Text>
          </View>
          <View style={styles.sectionMoney}>
            <Text style={styles.earningsBold}>
              Método de pago:
            </Text>
            <Text style={styles.distance}>
              {paymentMethod}
            </Text>
          </View>
        </View>
        <View style={styles.sectionButtons}>
          <View style={styles.button}>
            <PrimaryButton text={'Aceptar'}
              disabled={false}
              onPress={()=>onPress()}>
            </PrimaryButton>
          </View>
        </View>
        </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: '100%',
    width: '100%',
    justifyContent: 'flex-end',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)'
  },
  border: {
    width: '100%',
    marginHorizontal: 25,
    position: 'absolute',
    alignSelf: 'center',
    borderTopWidth: 3,
    borderColor: Colors.CELESTE_PALIDO,
    backgroundColor: '#FFFFFF',
  },
  section: {
    flexDirection: 'row',
  },   
  sectionTop: {
    marginTop: 10,
  },    
  sectionMoney: {
    alignSelf: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },    
  sectionButtons: {
    marginTop: 20,
    marginBottom: 15,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: {
    marginVertical: 10,
    marginHorizontal: -50,
    width: 250,
  },
  icon: {
    marginLeft: 20, 
    marginRight: 10, 
    marginTop: 10, 
  },
  newTrip: {
    textAlign: 'center',
    fontSize: 40,
    alignSelf: 'center',
    color: Colors.AZUL_OSCURO,
    margin: 10,
    fontWeight: 'bold',
    borderBottomWidth: 1.5,
    borderBottomColor: Colors.AZUL_OSCURO,
  },
  earningsBold: {
    textAlign: 'center',
    fontSize: 22,
    alignSelf: 'flex-start',
    color: Colors.AZUL_OSCURO,
    marginRight: 10,
    fontWeight: 'bold',
  },
  distance: {
    textAlign: 'center',
    fontSize: 22,
    alignSelf: 'flex-start',
    color: Colors.AZUL_OSCURO,
  },
  location: {
    textAlign: 'center',
    fontSize: 20,
    color: Colors.AZUL_OSCURO,
    marginTop: 10,
  },
  containerIconPerson: {
    width: '90%',
    flexDirection: 'row',
    alignSelf: 'center',
    alignItems: 'center',
    marginTop: 25,
    marginLeft: 30,
  },
  clientNameText: {
    fontSize: 18,
    color: Colors.AZUL_OSCURO,
  },
  ratingText: {
    color: Colors.AZUL_OSCURO,
    fontSize: 20,
    marginStart: 5
  },
  earnings: {
    textAlign: 'center',
    fontSize: 24,
    alignSelf: 'flex-end',
    color: Colors.AZUL_OSCURO,
    margin: 10,
    fontWeight: 'bold',
    marginLeft: 66, 
    marginRight: 15, 
}
});

export default TripFinalDetails;